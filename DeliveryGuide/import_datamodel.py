#!/usr/bin/env python3
"""Regenerate data-entities.csv from the DataModel journey-data snapshot. Stdlib only."""
import csv
import json
from pathlib import Path

BASE = Path(__file__).resolve().parent
DM = BASE.parent / "DataModel" / "journey-data.json"
OUT = BASE / "data" / "source" / "data-entities.csv"

STAGE_MAP = {
    "access": "STG-ACCESS", "catalog": "STG-CATALOG", "pricing": "STG-PRICING",
    "promotions": "STG-PROMOTIONS", "quotes": "STG-QUOTES", "cart": "STG-CART",
    "order": "STG-ORDERCAPTURE", "fulfill": "STG-FULFILLMENT", "tax": "STG-TAX",
    "returns": "STG-RETURNS", "billing": "STG-INVOICES", "payments": "STG-PAYMENTS",
    "service": "STG-SERVICE", "ops": "STG-OPERATIONS",
}
FIELDS = ["id", "name", "apiName", "primaryStageId", "subcategory", "classification", "role", "meaning", "example", "notes", "sourceIds", "sourceUrl", "status"]


def main():
    data = json.loads(DM.read_text(encoding="utf-8"))
    rows = []
    for obj in data["objects"]:
        stage = STAGE_MAP[obj["primary_stage"]]
        details = (obj.get("stage_details") or {}).get(obj["primary_stage"]) or {}
        notes = obj.get("note") or ""
        if obj.get("also_stages"):
            notes = (notes + " " if notes else "") + "Also placed in DataModel stages: " + ", ".join(obj["also_stages"])
        api = obj.get("api") or ""
        if "__c" in (api + obj.get("name", "")) and "candidate" not in notes.lower():
            notes = (notes + " " if notes else "") + "API name is a captured candidate; verify in target org."
        if obj.get("classification") == "Custom / packaged":
            suffix = " Captured custom/packaged object from the DataModel snapshot; not a recommendation — use only if unavoidable and owner-approved."
            if suffix.strip().lower() not in notes.lower():
                notes = (notes + " " if notes else "") + suffix.strip()
        rows.append({
            "id": obj["row_id"],
            "name": obj["name"],
            "apiName": api,
            "primaryStageId": stage,
            "subcategory": details.get("subcategory") or "",
            "classification": obj.get("classification") or "",
            "role": obj.get("scope") or "",
            "meaning": obj.get("meaning") or "",
            "example": obj.get("example") or "",
            "notes": notes.strip(),
            "sourceIds": "SRC-074",
            "sourceUrl": "" if obj.get("classification") in ("Custom / packaged", "External record") else (obj.get("source") or "").strip(),
            "status": "active",
        })
    with OUT.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)
    print(f"Wrote {len(rows)} data entities to {OUT.name}")


if __name__ == "__main__":
    main()
