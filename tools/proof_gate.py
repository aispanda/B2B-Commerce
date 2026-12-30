#!/usr/bin/env python3
"""Proof gate wrapper over the repository's existing checks.

Usage:
  python3 tools/proof_gate.py [--since YYYY-MM-DD] [--base REF] [--brief PATH] [--spec PATH]
  python3 tools/proof_gate.py --self-test

Requires PyYAML for check_spec.py and validate_guide.py when specs are checked
(or run with: uv run --with pyyaml python3 tools/proof_gate.py).

The wrapper prints findings in the shared format:
  SEVERITY CODE TARGET: message | fix: one short action
Exit 0 only when every selected check passes.
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GUIDE = ROOT / "DeliveryGuide"
DATA_SOURCE = GUIDE / "data" / "source"
CHECK_BRIEF = ROOT / "DeliveryTemplate" / "check_brief.py"
CHECK_SCREENS = ROOT / "DeliveryTemplate" / "screen-spec" / "check_screens.py"
CHECK_SPEC = GUIDE / "build-spec" / "check_spec.py"
VERIFY_QUOTES = GUIDE / "build-spec" / "verify_quotes.py"
VALIDATE_GUIDE = GUIDE / "validate_guide.py"
STATE_GENERATOR = ROOT / "tools" / "generate_state.py"
FIXTURES = ROOT / "tools" / "proof-gate" / "fixtures"
QUOTE_CACHE = GUIDE / "build-spec" / "examples" / "quotes" / "cache"


def rel(path: Path) -> str:
    try:
        return path.resolve().relative_to(ROOT.resolve()).as_posix()
    except ValueError:
        return str(path)


def finding(code: str, target: str, message: str, fix: str) -> str:
    return f"ERROR {code} {target}: {message} | fix: {fix}"


def run_child(args: list[object], cwd: Path = ROOT) -> tuple[int, str]:
    proc = subprocess.run(
        [sys.executable, *[str(arg) for arg in args]],
        cwd=str(cwd),
        capture_output=True,
        text=True,
    )
    output = (proc.stdout or "") + (proc.stderr or "")
    return proc.returncode, output


def has_standard_finding(output: str) -> bool:
    return any(line.startswith(("ERROR ", "FAIL ")) for line in output.splitlines())


def csv_file_findings(path: Path) -> list[str]:
    label = rel(path)
    try:
        with path.open("r", encoding="utf-8", newline="") as handle:
            reader = csv.reader(handle, strict=True)
            try:
                rows = [(reader.line_num, row) for row in reader]
            except csv.Error as exc:
                return [finding("csv_parse", f"{label}:{reader.line_num}", f"CSV does not parse ({exc})", "Quote commas and quotes and keep one header plus complete rows.")]
    except (OSError, UnicodeError) as exc:
        return [finding("csv_parse", label, f"CSV cannot be read ({exc})", "Make the CSV UTF-8 text and readable.")]
    if not rows or not any(cell.strip() for cell in rows[0][1]):
        return [finding("csv_parse", label, "CSV header is missing or empty", "Add the header row and one or more data rows.")]
    width = len(rows[0][1])
    for line_no, row in rows[1:]:
        if not row:
            continue
        if len(row) != width:
            return [finding("csv_parse", f"{label}:{line_no}", f"expected {width} columns, got {len(row)}", "Quote commas and keep the same number of columns as the header.")]
    return []


def csv_targets() -> list[Path]:
    paths: list[Path] = []
    for directory in (DATA_SOURCE, ROOT / "raid"):
        if directory.is_dir():
            paths.extend(sorted(directory.glob("*.csv")))
    status = ROOT / "runs" / "status.csv"
    if status.is_file():
        paths.append(status)
    return paths


def active_brief_paths() -> list[Path]:
    status = ROOT / "runs" / "status.csv"
    if not status.is_file():
        return []
    paths: list[Path] = []
    with status.open("r", encoding="utf-8", newline="") as handle:
        for row in csv.DictReader(handle):
            run = (row.get("run") or "").strip()
            merge = (row.get("merge_commit") or "").strip()
            if run and not merge:
                paths.append(ROOT / "runs" / run / "brief.yaml")
    return paths


def changed_files(base: str) -> tuple[list[Path] | None, str | None]:
    proc = subprocess.run(
        ["git", "-C", str(ROOT), "diff", "--name-only", "--diff-filter=ACM", f"{base}...HEAD"],
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        return None, (proc.stderr or proc.stdout or "git diff failed").strip().splitlines()[0]
    return [ROOT / line.strip() for line in proc.stdout.splitlines() if line.strip()], None


def dedupe(paths: list[Path]) -> list[Path]:
    seen: set[str] = set()
    result: list[Path] = []
    for path in paths:
        key = str(path.resolve())
        if key not in seen:
            seen.add(key)
            result.append(path)
    return sorted(result, key=lambda p: rel(p))


def report_result(name: str, ok: bool, output: str, fallback_target: str, results: list[tuple[str, bool, str]]) -> None:
    if ok:
        results.append((name, True, "pass"))
        return
    if output.strip():
        print(output.rstrip())
    if not has_standard_finding(output):
        print(finding(f"{name}_failed", fallback_target, f"{name} exited nonzero without a diagnostic", "Fix the checker output and rerun the proof gate."))
    results.append((name, False, "fail"))


def self_test() -> int:
    cases: list[tuple[str, int, str, str]] = []

    brief = FIXTURES / "bad-brief" / "brief.yaml"
    since_file = FIXTURES / "bad-brief" / "since.txt"
    decisions = FIXTURES / "bad-brief" / "decisions.csv"
    since = since_file.read_text(encoding="utf-8").strip() if since_file.is_file() else "2026-12-30"
    rc, out = run_child([CHECK_BRIEF, "--brief", rel(brief), "--decisions", rel(decisions), "--since", since])
    cases.append(("bad-brief", rc, out, "ERROR decision_not_recorded"))

    csv_file = FIXTURES / "bad-csv" / "broken.csv"
    csv_out = "\n".join(csv_file_findings(csv_file))
    cases.append(("bad-csv", 1 if csv_out else 0, csv_out, "ERROR csv_parse"))

    missing_copy = FIXTURES / "missing-copy-key"
    rc, out = run_child([CHECK_SCREENS, "--root", rel(missing_copy), "--mode", "draft"])
    cases.append(("missing-copy-key", rc, out, "ERROR missing_copy_key"))

    bad_spec = FIXTURES / "bad-spec.yaml"
    rc, out = run_child([CHECK_SPEC, rel(bad_spec)])
    cases.append(("bad-spec", rc, out, "ERROR invalid_tool"))

    bad_quote = FIXTURES / "bad-quote.yaml"
    rc, out = run_child([VERIFY_QUOTES, "--specs", rel(bad_quote), "--cache", rel(QUOTE_CACHE)])
    cases.append(("bad-quote", rc, out, "ERROR quote_not_on_page"))

    failed = False
    for name, rc, out, expected in cases:
        if rc != 0 and expected in out:
            print(f"PASS proof_gate seeded_fixture {name}: caught {expected}")
        else:
            failed = True
            print(finding("seeded_fixture_not_caught", name, f"expected nonzero with {expected}; got exit {rc}", "Fix the wrapper or fixture so the seeded fault fails the gate."))
            if out.strip():
                print(out.rstrip())
    print("RESULT: " + ("FAIL" if failed else "PASS"))
    return 1 if failed else 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Run the repository proof gate.")
    parser.add_argument("--self-test", action="store_true", help="run seeded failure fixtures and exit")
    parser.add_argument("--since", default=dt.datetime.now(dt.timezone.utc).date().isoformat(), help="decision cutoff date for check_brief (default: UTC today)")
    parser.add_argument("--base", help="git base ref; select changed run briefs and changed build specs")
    parser.add_argument("--brief", action="append", default=[], help="run brief to check (repeatable)")
    parser.add_argument("--spec", action="append", default=[], help="build spec to check and quote-verify (repeatable)")
    args = parser.parse_args()
    if args.self_test:
        return self_test()

    results: list[tuple[str, bool, str]] = []
    changed: list[Path] = []
    if args.base:
        changed_result, error = changed_files(args.base)
        if changed_result is None:
            print(finding("git_base_unreachable", args.base, f"cannot read changed files ({error})", "Fetch the base ref or omit --base."))
            return 1
        changed = changed_result

    # 1. Strict CSV parse gate on source registers, RAID and run status.
    csv_errors: list[str] = []
    targets = csv_targets()
    for path in targets:
        csv_errors.extend(csv_file_findings(path))
    if csv_errors:
        print("\n".join(csv_errors))
        results.append(("csv_parse", False, "fail"))
    else:
        results.append(("csv_parse", True, f"{len(targets)} files"))

    # 2. Existing checkers.
    rc, output = run_child([CHECK_SCREENS, "--root", "DeliveryGuide", "--mode", "publish"])
    report_result("check_screens", rc == 0, output, "DeliveryGuide", results)

    rc, output = run_child([VALIDATE_GUIDE])
    report_result("validate_guide", rc == 0, output, "DeliveryGuide", results)

    briefs: list[Path] = []
    if args.brief:
        briefs.extend(ROOT / value for value in args.brief)
    else:
        briefs.extend(active_brief_paths())
        briefs.extend(path for path in changed if re.fullmatch(r"runs/[^/]+/brief\.yaml", rel(path)))
    briefs = dedupe(briefs)
    if not briefs:
        results.append(("check_brief", True, "skipped: no run brief"))
        print("SKIP proof_gate check_brief: no active or changed run brief")
    for brief in briefs:
        if not brief.is_file():
            print(finding("missing_brief", rel(brief), "run brief file not found", "Add the run brief under runs/<run id>/brief.yaml."))
            results.append((f"check_brief:{rel(brief)}", False, "fail"))
            continue
        rc, output = run_child([CHECK_BRIEF, "--brief", rel(brief), "--decisions", rel(DATA_SOURCE / "decisions.csv"), "--since", args.since])
        report_result(f"check_brief:{rel(brief)}", rc == 0, output, rel(brief), results)

    specs = [ROOT / value for value in args.spec]
    specs.extend(path for path in changed if re.fullmatch(r"DeliveryGuide/build-spec/build-specs/[^/]+\.yaml", rel(path)))
    specs = dedupe(specs)
    if not specs:
        results.append(("check_spec", True, "skipped: no changed specs"))
        results.append(("verify_quotes", True, "skipped: no changed specs"))
        print("SKIP proof_gate check_spec and verify_quotes: no changed build specs")
    else:
        for spec in specs:
            rc, output = run_child([CHECK_SPEC, rel(spec), rel(DATA_SOURCE)])
            report_result(f"check_spec:{rel(spec)}", rc == 0, output, rel(spec), results)
        rc, output = run_child([VERIFY_QUOTES, "--specs", *[rel(spec) for spec in specs]])
        report_result("verify_quotes", rc == 0, output, "build specs", results)

    rc, output = run_child([STATE_GENERATOR, "--check"])
    report_result("state", rc == 0, output, "STATE.md", results)

    failed = [name for name, ok, _ in results if not ok]
    if failed:
        print(f"RESULT: FAIL ({len(failed)} check(s) failed)")
        return 1
    for name, _, detail in results:
        print(f"PASS proof_gate {name}: {detail}")
    print("RESULT: PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
