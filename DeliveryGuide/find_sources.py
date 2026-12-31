#!/usr/bin/env python3
"""Find DeliveryGuide sources by structured triage metadata. Stdlib only."""
import argparse
import csv
import json
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent
SRC = BASE / "data" / "source" / "docsources.csv"


def csv_list(value):
    return [x.strip() for x in (value or "").split(",") if x.strip()]


def main():
    ap = argparse.ArgumentParser(description="Find relevant DeliveryGuide sources.")
    ap.add_argument("--id", help="Comma-separated source IDs")
    ap.add_argument("--category", help="Comma-separated categories")
    ap.add_argument("--use-for", dest="use_for", help="Comma-separated useFor values")
    ap.add_argument("--topic", help="Comma-separated topic tags")
    ap.add_argument("--tier", help="Comma-separated authorityTier values")
    ap.add_argument("--status", default="active", help="Status filter (default: active; use all for any)")
    ap.add_argument("--limit", type=int, default=8)
    ap.add_argument("--json", action="store_true", help="Output JSON")
    args = ap.parse_args()

    ids = set(csv_list(args.id))
    cats = set(csv_list(args.category))
    uses = set(csv_list(args.use_for))
    topics = set(csv_list(args.topic))
    tiers = set(csv_list(args.tier))

    with SRC.open(encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))

    matched = []
    for row in rows:
        if args.status != "all" and row.get("status") != args.status:
            continue
        if ids and row["id"] not in ids:
            continue
        if cats and row.get("category") not in cats:
            continue
        if tiers and row.get("authorityTier") not in tiers:
            continue
        row_use = {x.strip() for x in (row.get("useFor") or "").split(";") if x.strip()}
        row_topics = {x.strip() for x in (row.get("topics") or "").split(";") if x.strip()}
        if uses and not (uses & row_use):
            continue
        if topics and not (topics & row_topics):
            continue
        matched.append(row)

    # Rank explicit IDs first, then authority tier priority, then ID.
    tier_rank = {"primary-official": 0, "official-github": 1, "standards": 2, "regulatory": 2, "independent-research": 3}
    matched.sort(key=lambda r: (0 if r["id"] in ids else 1, tier_rank.get(r.get("authorityTier"), 9), r["id"]))
    matched = matched[: max(1, args.limit)]

    if args.json:
        print(json.dumps(matched, indent=2, ensure_ascii=False))
        return 0

    if not matched:
        print("No matching sources.")
        return 1
    for r in matched:
        print(f"{r['id']} | {r['title']} | {r.get('category','')} | {r.get('authorityTier','')} | {r.get('topics','')}")
        print(f"  {r['url']}")
        print(f"  Use: {r.get('useFor','')} — {r.get('supports','')}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
