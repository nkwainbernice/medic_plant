git add ../med_plant.zip
git commit -m "updated_scan"# Medic Plants — Backend

FastAPI service that plugs into the existing scan flow:

```
scan.tsx (capture) -> review.tsx (POST /identify) -> analyzing.tsx (waiting) -> result.tsx (show data)
```

## Setup

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env        # then fill in PLANTNET_API_KEY
export $(cat .env | xargs)  # or use python-dotenv / your process manager
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

Get a free Pl@ntNet API key at https://my.plantnet.org/.

## Endpoint

`POST /identify` — multipart/form-data, field name `image` (jpeg/png, max 10MB).

Response:

```json
{
  "success": true,
  "best_match": {
    "scientific_name": "Aloe barbadensis",
    "common_names": ["Aloe Vera"],
    "confidence": 0.9123
  },
  "alternatives": [ /* up to 3 more candidates */ ],
  "benefits": {
    "common_name": "Aloe Vera",
    "uses": ["Soothing minor burns and skin irritation", "..."],
    "preparation": "Gel applied topically from the fresh leaf.",
    "caution": "Oral use of aloe latex can cause digestive upset; consult a professional before ingesting."
  }
}
```

If the species isn't in `plant_benefits.py` yet, `benefits` is `null` — handle that in `result.tsx` with a "no data on file yet" state instead of showing nothing.

## Wiring it into review.tsx

```tsx
const formData = new FormData();
formData.append("image", {
  uri: photoUri,
  name: "leaf.jpg",
  type: "image/jpeg",
} as any);

const response = await fetch("http://YOUR_BACKEND_HOST:8000/identify", {
  method: "POST",
  body: formData,
  headers: { "Content-Type": "multipart/form-data" },
});

const data = await response.json();
router.push({ pathname: "/scan/result", params: { data: JSON.stringify(data) } });
```

Route through `analyzing.tsx` while the request is in flight (show it immediately after the POST fires, navigate to `result.tsx` once the response resolves).

## Growing the benefits database

`plant_benefits.py` currently ships with 5 sample plants (Aloe Vera, Neem, Peppermint, Ginger, Chamomile) as a starting scaffold. Swap `BENEFITS_DB` for a real table (SQLite/Postgres) once your plant list grows past a few dozen entries — the `get_benefits()` interface won't need to change.

## Notes on medical content

Since this app surfaces health-related information, consider adding a visible disclaimer in the UI ("Traditional/informational use only — not a substitute for professional medical advice") near wherever `benefits.uses` is displayed.
