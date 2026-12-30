#!/usr/bin/env python3
"""Check that a brief has the required fields and cited decisions are recorded.

Usage: python3 check_brief.py --brief <brief.yaml> --decisions <decisions.csv> --since <YYYY-MM-DD>

Reads the brief's top-level fields and decisions list with a simple line
parser (no YAML library). Exits 1 with one line per problem when a required
field is missing, a field value is invalid, a cited ID is missing from
decisions.csv or an Accepted decision dated on or after --since is not cited.
"""
from __future__ import annotations

import argparse
import csv
import re
import sys
from pathlib import Path

REQUIRED_FIELDS = (
    "run",
    "priority",
    "base",
    "branch",
    "pr_title",
    "scope",
    "out_of_scope",
    "acceptance",
    "report",
    "privacy",
)
FIELD_FIXES = {
    "run": "Set run to the run id.",
    "priority": "Set priority to high, normal or low.",
    "base": "Set base to the full 40-character base commit SHA.",
    "branch": "Set branch to the run branch name, not main.",
    "pr_title": "Set pr_title to the run id.",
    "scope": "List what is in scope for this run.",
    "out_of_scope": "List what is explicitly out of scope for this run.",
    "acceptance": "List the commands or observable results that prove the change.",
    "report": "Name the run report and handover files.",
    "privacy": "State the privacy rule for changed files and handover.",
}
BASE_RE = re.compile(r"^[0-9a-f]{40}$")
BRANCH_RE = re.compile(r"^[A-Za-z0-9._/-]+$")


def finding(code: str, target: str, message: str, fix: str) -> str:
    return f"ERROR {code} {target}: {message} | fix: {fix}"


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


def parse_top_fields(text: str) -> dict[str, list[str]]:
    fields: dict[str, list[str]] = {}
    current: str | None = None
    for line in text.splitlines():
        match = re.match(r"^([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.*)$", line)
        if match:
            current = match.group(1)
            fields[current] = [match.group(2)]
        elif current is not None:
            fields[current].append(line)
    return fields


def meaningful_lines(lines: list[str]) -> list[str]:
    result: list[str] = []
    for raw in lines:
        value = raw.strip()
        if not value or value.startswith("#"):
            continue
        if value in ("|", ">", "|-", ">-", "|+", ">+", "[]", "{}", "null", "~"):
            continue
        result.append(value)
    return result


def scalar_value(lines: list[str]) -> str:
    parts = meaningful_lines(lines)
    if len(parts) != 1:
        return " ".join(parts).strip().strip("\"'")
    return parts[0].strip().strip("\"'")


def brief_field_problems(text: str, brief_path: Path) -> list[str]:
    fields = parse_top_fields(text)
    problems: list[str] = []
    name = brief_path.name
    for field in REQUIRED_FIELDS:
        lines = fields.get(field)
        if lines is None or not meaningful_lines(lines):
            problems.append(
                finding(
                    "brief_missing_field",
                    f"{name}:{field}",
                    "required brief field is missing or empty",
                    FIELD_FIXES[field],
                )
            )

    values = {
        field: scalar_value(fields.get(field, []))
        for field in ("run", "priority", "base", "branch", "pr_title")
    }
    if values["priority"] and values["priority"].lower() not in ("high", "normal", "low"):
        problems.append(
            finding(
                "brief_invalid_field",
                f"{name}:priority",
                "priority must be high, normal or low",
                FIELD_FIXES["priority"],
            )
        )
    if values["base"] and not BASE_RE.fullmatch(values["base"]):
        problems.append(
            finding(
                "brief_invalid_field",
                f"{name}:base",
                "base must be a 40-character lowercase commit SHA",
                FIELD_FIXES["base"],
            )
        )
    if values["branch"] and (not BRANCH_RE.fullmatch(values["branch"]) or values["branch"] in ("main", "master")):
        problems.append(
            finding(
                "brief_invalid_field",
                f"{name}:branch",
                "branch must be a branch name other than main",
                FIELD_FIXES["branch"],
            )
        )
    if values["run"] and values["pr_title"] and values["pr_title"] != values["run"]:
        problems.append(
            finding(
                "brief_pr_title_mismatch",
                f"{name}:pr_title",
                "pr_title must match run",
                FIELD_FIXES["pr_title"],
            )
        )
    return problems


def main() -> int:
    parser = argparse.ArgumentParser(description="Check brief fields and decision references.")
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

    brief_text = brief_path.read_text(encoding="utf-8")
    cited = parse_brief_decisions(brief_text)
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
    problems.extend(brief_field_problems(brief_text, brief_path))
    for problem in problems:
        print(problem)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
