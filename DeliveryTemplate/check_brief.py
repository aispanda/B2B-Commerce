#!/usr/bin/env python3
"""Check that a brief has the required fields and cited decisions are recorded.

Usage: python3 check_brief.py --brief <brief.yaml> --decisions <decisions.csv> --since <YYYY-MM-DD>

Reads the brief's top-level fields, run_on mapping, skills, edits, gates and
decisions list with a simple line parser (no YAML library). Exits 1 with one
line per problem when a required field is missing, a scalar field is invalid
or placeholder text, a run_on value is missing, a cited decision is missing or
not Accepted without quoted owner_words, or an Accepted decision dated on or
after --since is not cited.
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
    "run_on",
    "skills",
    "merge",
    "edits",
    "gates",
    "acceptance",
    "report",
    "privacy",
    "stop_and_report_if",
)
SCALAR_FIELDS = ("run", "priority", "base", "branch", "pr_title")
RUN_ON_FIELDS = ("ide", "thread", "model", "reasoning")
FIELD_FIXES = {
    "run": "Set run to the run id.",
    "priority": "Set priority to high, normal or low.",
    "base": "Set base to the full 40-character base commit SHA.",
    "branch": "Set branch to the branch name, not main.",
    "pr_title": "Set pr_title to the run id.",
    "scope": "List what is in scope for this run.",
    "out_of_scope": "List what is explicitly out of scope for this run.",
    "run_on": "Provide run_on with concrete ide, thread, model and reasoning values.",
    "skills": "List the skills loaded for this run with name, source and version.",
    "merge": "Set merge to yes or no.",
    "edits": "List the exact edits allowed by this brief.",
    "gates": "List the commands or checks that must pass.",
    "acceptance": "List the commands or observable results that prove the change.",
    "report": "Name the run report and handover files.",
    "privacy": "State the privacy rule for changed files and handover.",
    "stop_and_report_if": "List the conditions that make the executor stop and report.",
    "decisions": "List the decision IDs applied by this brief (or []).",
}
BASE_RE = re.compile(r"^[0-9a-f]{40}$")
BRANCH_RE = re.compile(r"^[A-Za-z0-9._/-]+$")
PLACEHOLDER_RE = re.compile(r"(replace|todo|placeholder|existing|<[^>]+>|\btbd\b)", re.IGNORECASE)
DECISION_RE = re.compile(r"DEC-\d{3}")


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


def parse_owner_word_decisions(text: str) -> set[str]:
    lines = text.splitlines()
    ids: set[str] = set()
    index = 0
    while index < len(lines):
        if re.match(r"^owner_words\s*:\s*", lines[index]):
            index += 1
            while index < len(lines):
                if re.match(r"^[A-Za-z_][A-Za-z0-9_-]*\s*:", lines[index]):
                    break
                ids.update(DECISION_RE.findall(lines[index]))
                index += 1
            continue
        index += 1
    return ids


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


def has_placeholder(value: str) -> bool:
    return bool(PLACEHOLDER_RE.search(value))


def parse_run_on(lines: list[str]) -> dict[str, str]:
    values: dict[str, str] = {}
    for raw in lines:
        match = re.match(r"^\s+([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.*)$", raw)
        if not match:
            continue
        key = match.group(1)
        value = match.group(2).strip().strip("\"'")
        if key in RUN_ON_FIELDS:
            values[key] = value
    inline = lines[0].strip() if lines else ""
    if inline.startswith("{") and inline.endswith("}"):
        for item in inline[1:-1].split(","):
            if ":" not in item:
                continue
            key, value = item.split(":", 1)
            key = key.strip()
            if key in RUN_ON_FIELDS:
                values[key] = value.strip().strip("\"'")
    return values


def field_is_present(fields: dict[str, list[str]], field: str) -> bool:
    lines = fields.get(field)
    if lines is None:
        return False
    raw = " ".join(line.strip() for line in lines if line.strip())
    if raw.strip() == "[]":
        return True
    return bool(meaningful_lines(lines))


def brief_field_problems(text: str, brief_path: Path) -> list[str]:
    fields = parse_top_fields(text)
    problems: list[str] = []
    name = brief_path.name
    for field in REQUIRED_FIELDS:
        if lines := fields.get(field):
            present = field_is_present(fields, field)
        else:
            present = False
        if not present:
            problems.append(
                finding(
                    "brief_missing_field",
                    f"{name}:{field}",
                    "required brief field is missing or empty",
                    FIELD_FIXES[field],
                )
            )
    if "decisions" not in fields:
        problems.append(
            finding(
                "brief_missing_field",
                f"{name}:decisions",
                "required brief field is missing or empty",
                FIELD_FIXES["decisions"],
            )
        )

    values = {
        field: scalar_value(fields.get(field, []))
        for field in SCALAR_FIELDS
    }
    for field in SCALAR_FIELDS:
        value = values[field]
        if value and has_placeholder(value):
            problems.append(
                finding(
                    "brief_invalid_field",
                    f"{name}:{field}",
                    "field must be concrete and must not contain placeholder text",
                    FIELD_FIXES[field],
                )
            )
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

    run_on = parse_run_on(fields.get("run_on", []))
    for key in RUN_ON_FIELDS:
        value = run_on.get(key, "")
        target = f"{name}:run_on.{key}"
        fix = f"Set run_on.{key} to the actual {key} value."
        if not value:
            if field_is_present(fields, "run_on"):
                problems.append(
                    finding("brief_missing_field", target, "required run_on field is missing or empty", fix)
                )
        elif has_placeholder(value):
            problems.append(
                finding("brief_invalid_field", target, "run_on value must be concrete and not placeholder text", fix)
            )

    merge = scalar_value(fields.get("merge", []))
    if "merge" in fields and field_is_present(fields, "merge") and merge.lower() not in ("yes", "no"):
        problems.append(
            finding(
                "brief_invalid_field",
                f"{name}:merge",
                "merge must be yes or no",
                FIELD_FIXES["merge"],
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
    owner_words = parse_owner_word_decisions(brief_text)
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
        else:
            status = str(by_id[decision_id].get("status") or "").strip().lower()
            if status != "accepted" and decision_id not in owner_words:
                problems.append(
                    f"ERROR decision_not_accepted {brief_path.name}:{decision_id}: "
                    "cited decision is not Accepted and has no quoted owner_words | fix: Cite an Accepted decision or quote owner_words for it."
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
