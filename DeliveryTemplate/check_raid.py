#!/usr/bin/env python3
"""Check the private RAID CSV schema and required fields. Stdlib only.

Usage:
  python3 check_raid.py --open raid-open-private.csv --closed raid-closed-private.csv

The RAID log is stored in the private Google Drive project folder, not this public
repository. Run this checker on downloaded private copies or on the blank templates.
"""
from __future__ import annotations

import argparse
import csv
import sys
from pathlib import Path

OPEN_FIELDS = [
    "id", "type", "statement", "impact", "owner", "status", "raised", "next",
    "blockingTask", "nextOwner", "unblockCondition", "linkedWork", "decisionNeeded",
]
CLOSED_FIELDS = [
    "id", "type", "statement", "impact", "owner", "status", "raised", "next",
    "closed", "closedBy", "blockingTask", "nextOwner", "unblockCondition", "linkedWork", "decisionNeeded",
]
ISSUE_RISK_FIELDS = ("blockingTask", "nextOwner", "unblockCondition", "linkedWork")
VALID_TYPES = {"issue", "risk", "assumption", "question"}


def finding(code: str, target: str, message: str, fix: str) -> str:
    return f"ERROR {code} {target}: {message} | fix: {fix}"


def check_file(path: Path, required_fields: list[str], label: str) -> list[str]:
    problems: list[str] = []
    if not path.is_file():
        return [finding("raid_missing_file", label, "RAID CSV file not found", "Download the private Drive RAID CSV or pass the correct path.")]
    try:
        with path.open("r", encoding="utf-8", newline="") as handle:
            reader = csv.DictReader(handle, strict=True)
            fieldnames = reader.fieldnames or []
            missing_columns = [field for field in required_fields if field not in fieldnames]
            for field in missing_columns:
                problems.append(finding("raid_missing_column", f"{label}:{field}", f"required column {field} is missing", f"Add {field} to the {label} header."))
            for line_no, row in enumerate(reader, start=2):
                rid = (row.get("id") or "").strip() or f"line {line_no}"
                row_type = (row.get("type") or "").strip().lower()
                if row_type and row_type not in VALID_TYPES:
                    problems.append(finding("raid_invalid_type", f"{label}:{rid}:type", f"unknown type {row.get('type')!r}", "Use issue, risk, assumption or question."))
                if row_type in ("issue", "risk"):
                    for field in ISSUE_RISK_FIELDS:
                        value = (row.get(field) or "").strip()
                        if not value:
                            problems.append(finding("raid_missing_field", f"{label}:{rid}:{field}", f"{field} is required for {row_type} rows", f"Fill {field} or change the row type."))
                decision = (row.get("decisionNeeded") or "").strip()
                low = decision.lower()
                if not decision or not (low == "none" or low.startswith("owner decision")):
                    problems.append(finding("raid_decision_needed", f"{label}:{rid}:decisionNeeded", "decisionNeeded must be none or start with owner decision", "Set decisionNeeded to none or owner decision: ..."))
    except (OSError, UnicodeError, csv.Error) as exc:
        problems.append(finding("raid_parse_error", label, f"RAID CSV cannot be read ({exc})", "Fix the CSV encoding, quoting and structure."))
    return problems


def main() -> int:
    parser = argparse.ArgumentParser(description="Check private RAID CSV schema and required fields.")
    parser.add_argument("--open", dest="open_path", default="raid-open-private.csv", help="open RAID CSV path")
    parser.add_argument("--closed", dest="closed_path", default="raid-closed-private.csv", help="closed RAID CSV path")
    args = parser.parse_args()

    problems = []
    problems.extend(check_file(Path(args.open_path), OPEN_FIELDS, Path(args.open_path).name))
    problems.extend(check_file(Path(args.closed_path), CLOSED_FIELDS, Path(args.closed_path).name))
    for problem in problems:
        print(problem)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
