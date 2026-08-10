"""
Medicinal benefits lookup.

Pl@ntNet identifies the species — it doesn't know anything about
medicinal use. This module maps a scientific name (and common
name fallbacks) to a small curated benefits record.

This starter set covers a handful of well-known medicinal plants.
Expand BENEFITS_DB as your dataset grows, or swap _lookup() for a
real database (SQLite/Postgres) once the list gets large.
"""

from typing import Optional

BENEFITS_DB: dict[str, dict] = {
    "aloe barbadensis": {
        "common_name": "Aloe Vera",
        "uses": [
            "Soothing minor burns and skin irritation",
            "Moisturizing dry skin",
            "Traditionally used to support wound healing",
        ],
        "preparation": "Gel applied topically from the fresh leaf.",
        "caution": "Oral use of aloe latex can cause digestive upset; consult a professional before ingesting.",
    },
    "azadirachta indica": {
        "common_name": "Neem",
        "uses": [
            "Traditional antiseptic for skin conditions",
            "Used in oral hygiene preparations",
            "Insect-repellent properties",
        ],
        "preparation": "Leaves boiled for topical rinses, or neem oil for skin application.",
        "caution": "Not recommended for pregnant women or young children without medical guidance.",
    },
    "mentha piperita": {
        "common_name": "Peppermint",
        "uses": [
            "Relieves digestive discomfort and bloating",
            "Traditionally used for headache relief (topical oil)",
            "Soothes nasal congestion",
        ],
        "preparation": "Leaves steeped as tea, or diluted essential oil for topical use.",
        "caution": "Peppermint oil can worsen acid reflux in some people.",
    },
    "zingiber officinale": {
        "common_name": "Ginger",
        "uses": [
            "Reduces nausea and motion sickness",
            "Anti-inflammatory support for joint discomfort",
            "Aids digestion",
        ],
        "preparation": "Fresh root steeped as tea or added to food.",
        "caution": "High doses may interact with blood-thinning medication.",
    },
    "matricaria chamomilla": {
        "common_name": "Chamomile",
        "uses": [
            "Promotes relaxation and better sleep",
            "Soothes mild digestive discomfort",
            "Anti-inflammatory for skin irritation",
        ],
        "preparation": "Dried flowers steeped as tea.",
        "caution": "May trigger allergic reaction in people sensitive to ragweed.",
    },
}


def _normalize(name: str) -> str:
    return name.strip().lower()


def get_benefits(scientific_name: str, common_names: Optional[list[str]] = None) -> Optional[dict]:
    """
    Look up medicinal benefits by scientific name first, falling
    back to common names. Returns None if nothing is on file —
    the app should show a generic "no data yet" state rather than
    fabricate information.
    """
    key = _normalize(scientific_name)
    if key in BENEFITS_DB:
        return BENEFITS_DB[key]

    for common in common_names or []:
        for entry in BENEFITS_DB.values():
            if _normalize(entry["common_name"]) == _normalize(common):
                return entry

    return None
