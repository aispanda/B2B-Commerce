#!/usr/bin/env python3
"""Check that brief decisions are recorded and cited. Stdlib only.

Usage: python3 check_brief.py --brief <brief.yaml> --decisions <decisions.csv> --since <YYYY-MM-DD>

Reads the brief's decisions: list with a simple line parser (no YAML library).
Exits 1 with one line per problem when a cited ID is missing from decisions.csv
or an Accepted decision dated on or after --since is not cited.
"""
from __future__ import annotations

import argparse
import csv
import re
import sys
from pathlib import Path


def parse_brief_decisions(text: str) -> list[str]:
    lines = text.splitlines()
    cited: list[str] = []
    index = 0
    while index < len(lines):
        line = lines[index]
        match = re.match(r"^decisions\s*:\s*(.*)$", line)
        if not match:
            index += 1
            continue
        rest = match.group(1).strip()
        if rest.startswith("[") and rest.endswith("]"):
            for item in rest[1:-1].split(","):
                item = item.strip().strip("\"'")
                if item:
                    cited.append(item)
        elif rest:
            for item in rest.split(","):
                item = item.strip().strip("\"'")
                if item:
                    cited.append(item)
        else:
            index += 1
            while index < len(lines):
                item_line = lines[index]
                item_match = re.match(r"^\s*-\s*(.+?)\s*$", item_line)
                if not item_match:
                    break
                cited.append(item_match.group(1).strip().strip("\"'"))
                index += 1
            continue
        index += 1
    return cited


def main() -> int:
    parser = argparse.ArgumentParser(description="Check brief decision references.")
    parser.add_argument("--brief", required=True)
    parser.add_argument("--decisions", required=True)
    parser.add_argument("--since", required=True)
    args = parser.parse_args()

    brief_path = Path(args.brief)
    decisions_path = Path(args.decisions)
    if not brief_path.is_file():
        print(f"{brief_path}: brief: file not found")
        return 1
    if not decisions_path.is_file():
        print(f"{decisions_path}: decisions: file not found")
        return 1

    cited = parse_brief_decisions(brief_path.read_text(encoding="utf-8"))
    rows = []
    with decisions_path.open(encoding="utf-8", newline="") as handle:
        for row in csv.DictReader(handle):
            rows.append(row)
    by_id = {str(row.get("id") or "").strip(): row for row in rows if row.get("id")}

    problems: list[str] = []
    for decision_id in sorted(set(cited)):
        if decision_id not in by_id:
            problems.append(
                f"ERROR decision_not_recorded {brief_path.name}:{decision_id}: "
                "cited decision is not in decisions.csv | fix: Use an existing decision id or add the decision to decisions.csv."
            )
    for row in sorted(rows, key=lambda r: str(r.get("id") or "")):
        decision_id = str(row.get("id") or "").strip()
        if (row.get("status") or "").strip().lower() != "accepted":
            continue
        date = (row.get("date") or "").strip()
        if date < args.since:
            continue
        if decision_id not in cited:
            problems.append(
                f"ERROR decision_not_cited {brief_path.name}:{decision_id}: "
                f"Accepted decision since {args.since} is not cited | fix: Cite {decision_id} in the brief decisions list."
            )
    for problem in problems:
        print(problem)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
