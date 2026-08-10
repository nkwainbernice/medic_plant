"""
Medic Plants — backend API
---------------------------
Receives a leaf/plant photo from the mobile app's scan flow
(scan.tsx -> review.tsx), identifies the species via the
Pl@ntNet API, and returns medicinal benefits alongside the
identification result.

Run locally:
    pip install -r requirements.txt
    export PLANTNET_API_KEY="your-key-here"
    uvicorn main:app --host 0.0.0.0 --port 8000 --reload

The app's review.tsx should POST the captured photo (multipart/
form-data, field name "image") to POST /identify.
"""

import os
import logging
from typing import Optional

import httpx
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from plant_benefits import get_benefits

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("medic-plants")

PLANTNET_API_KEY = os.environ.get("PLANTNET_API_KEY", "")
PLANTNET_URL = "https://my-api.plantnet.org/v2/identify/all"

MAX_IMAGE_SIZE_MB = 10
ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/jpg", "image/png"}

app = FastAPI(title="Medic Plants API", version="1.0.0")

# Allow the Expo app (dev + device) to call this API.
# Tighten allow_origins to your real domain before shipping.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class Species(BaseModel):
    scientific_name: str
    common_names: list[str]
    confidence: float


class IdentifyResponse(BaseModel):
    success: bool
    best_match: Optional[Species] = None
    alternatives: list[Species] = []
    benefits: Optional[dict] = None
    message: Optional[str] = None


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/identify", response_model=IdentifyResponse)
async def identify_plant(image: UploadFile = File(...)):
    """
    Accepts one plant photo, calls Pl@ntNet for species
    identification, and enriches the top match with medicinal
    benefits from our local database.
    """
    if not PLANTNET_API_KEY:
        raise HTTPException(
            status_code=500,
            detail="PLANTNET_API_KEY is not configured on the server.",
        )

    if image.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type: {image.content_type}. Use JPEG or PNG.",
        )

    image_bytes = await image.read()
    size_mb = len(image_bytes) / (1024 * 1024)
    if size_mb > MAX_IMAGE_SIZE_MB:
        raise HTTPException(
            status_code=400,
            detail=f"Image too large ({size_mb:.1f}MB). Max is {MAX_IMAGE_SIZE_MB}MB.",
        )

    try:
        result = await _call_plantnet(image_bytes, image.filename or "leaf.jpg", image.content_type)
    except httpx.HTTPStatusError as exc:
        logger.error("Pl@ntNet error: %s", exc.response.text)
        raise HTTPException(
            status_code=502,
            detail="Plant identification service returned an error.",
        ) from exc
    except httpx.RequestError as exc:
        logger.error("Pl@ntNet request failed: %s", exc)
        raise HTTPException(
            status_code=503,
            detail="Could not reach the plant identification service.",
        ) from exc

    species_results = result.get("results", [])
    if not species_results:
        return IdentifyResponse(
            success=False,
            message="No matching species found. Try a clearer, well-lit photo of a single leaf.",
        )

    def to_species(entry: dict) -> Species:
        sp = entry["species"]
        return Species(
            scientific_name=sp.get("scientificNameWithoutAuthor", "Unknown"),
            common_names=sp.get("commonNames", []),
            confidence=round(entry.get("score", 0.0), 4),
        )

    best = to_species(species_results[0])
    alternatives = [to_species(e) for e in species_results[1:4]]
    benefits = get_benefits(best.scientific_name, best.common_names)

    return IdentifyResponse(
        success=True,
        best_match=best,
        alternatives=alternatives,
        benefits=benefits,
    )


async def _call_plantnet(image_bytes: bytes, filename: str, content_type: str) -> dict:
    """Send the image to the Pl@ntNet identification endpoint."""
    async with httpx.AsyncClient(timeout=20.0) as client:
        files = {"images": (filename, image_bytes, content_type)}
        params = {"api-key": PLANTNET_API_KEY, "no-reject": "false"}
        response = await client.post(PLANTNET_URL, params=params, files=files)
        response.raise_for_status()
        return response.json()
