#!/usr/bin/env python3
"""Generate or check the one-page project state file from repo CSVs.

Sources: runs/status.csv and DeliveryGuide/data/source/decisions.csv.
Usage:
  python3 tools/generate_state.py            # print generated markdown
  python3 tools/generate_state.py --write    # write STATE.md
  python3 tools/generate_state.py --check    # fail if STATE.md is stale
"""
from __future__ import annotations

import argparse
import csv
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATUS = ROOT / "runs" / "status.csv"
DECISIONS = ROOT / "DeliveryGuide" / "data" / "source" / "decisions.csv"
STATE = ROOT / "STATE.md"


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle))


def short(value: str, length: int = 8) -> str:
    value = (value or "").strip()
    return value[:length] if value else "pending"


def render() -> str:
    status_rows = read_csv(STATUS)
    decision_rows = read_csv(DECISIONS)

    lines: list[str] = [
        "# Project state",
        "",
        "Generated view from `runs/status.csv` and `DeliveryGuide/data/source/decisions.csv`.",
        "Do not edit by hand. This is a view, not status; the source CSVs, GitHub and the open pull request are authoritative.",
        "",
    ]

    results = Counter((row.get("result") or "").strip() or "unknown" for row in status_rows)
    open_runs = [
        row for row in status_rows
        if not (row.get("merge_commit") or "").strip()
        and (row.get("result") or "").strip().lower() != "stopped"
    ]
    merged = [row for row in status_rows if (row.get("merge_commit") or "").strip()]
    cycle_values: list[float] = []
    for row in status_rows:
        raw_cycle = (row.get("cycle_minutes") or "").strip()
        if raw_cycle:
            try:
                cycle_values.append(float(raw_cycle))
            except ValueError:
                pass
    lines.extend([
        "## Runs",
        "",
        f"{len(status_rows)} run(s): " + ", ".join(f"{key} {value}" for key, value in sorted(results.items())) + f"; {len(merged)} merged, {len(open_runs)} awaiting merge.",
        "",
    ])
    if cycle_values:
        average = sum(cycle_values) / len(cycle_values)
        lines.extend([f"Cycle time (brief to merge): {len(cycle_values)} row(s), average {average:.1f} min.", ""])
    lines.extend([
        "| Run | Result | Pull request | Base | Merge commit | Cycle (min) |",
        "|---|---|---|---|---|---|",
    ])
    for row in reversed(status_rows):
        lines.append(
            f"| {row.get('run', '').strip()} | {row.get('result', '').strip()} | "
            f"{row.get('pull_request', '').strip() or '-'} | {short(row.get('base', ''))} | "
            f"{short(row.get('merge_commit', '')) if (row.get('merge_commit') or '').strip() else 'pending'} | "
            f"{(row.get('cycle_minutes') or '').strip() or '-'} |"
        )
    lines.append("")

    decision_counts = Counter((row.get("status") or "").strip() or "unknown" for row in decision_rows)
    latest_decisions = list(reversed(decision_rows))[:5]
    lines.extend([
        "## Decisions",
        "",
        f"{len(decision_rows)} decision(s): " + ", ".join(f"{key} {value}" for key, value in sorted(decision_counts.items())) + ".",
        "",
    ])
    if latest_decisions:
        lines.append("Latest decisions:")
        for row in latest_decisions:
            statement = " ".join((row.get("statement") or "").split())
            if len(statement) > 140:
                statement = statement[:137].rstrip() + "..."
            lines.append(f"- {row.get('id', '').strip()} ({row.get('date', '').strip()}, {(row.get('status') or '').strip()}): {statement}")
        lines.append("")

    lines.extend([
        "## RAID",
        "",
        "Private Google Drive project log; not mirrored in this public repository.",
        "",
        "## Next",
        "",
    ])
    if open_runs:
        for row in open_runs:
            lines.append(
                f"- {row.get('run', '').strip()}: pull request {row.get('pull_request', '').strip() or '-'} "
                f"({row.get('result', '').strip() or 'unknown'}), awaiting merge."
            )
    else:
        lines.append("- No run is awaiting merge.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate or check STATE.md from repo CSVs.")
    parser.add_argument("--write", action="store_true", help="write STATE.md")
    parser.add_argument("--check", action="store_true", help="fail when STATE.md differs from generated output")
    args = parser.parse_args()

    content = render()
    if args.write:
        STATE.write_text(content, encoding="utf-8")
        print("Wrote STATE.md")
        return 0
    if args.check:
        if not STATE.is_file():
            print("ERROR state_missing STATE.md: generated state file is missing | fix: Run python3 tools/generate_state.py --write and commit STATE.md.")
            return 1
        if STATE.read_text(encoding="utf-8") != content:
            print("ERROR state_drift STATE.md: generated state differs from the source CSVs | fix: Run python3 tools/generate_state.py --write and commit STATE.md.")
            return 1
        print("PASS state STATE.md: matches status and decisions CSVs")
        return 0
    print(content, end="")
    return 0


if __name__ == "__main__":
    sys.exit(main())
