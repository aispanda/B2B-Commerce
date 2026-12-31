#!/usr/bin/env python3
"""Proof gate wrapper over the repository's existing checks.

Usage:
  python3 tools/proof_gate.py [--base REF] [--since YYYY-MM-DD] [--brief PATH] [--spec PATH]
  python3 tools/proof_gate.py --self-test

The decision cutoff for check_brief comes from the brief's committed date, so
it stays fixed for a run; --since overrides it for tests or uncommitted work.

Requires PyYAML for check_spec.py and validate_guide.py when specs are checked
(install tools/proof-gate/requirements.txt, or run with uv).

The wrapper prints findings in the shared format:
  SEVERITY CODE TARGET: message | fix: one short action
Exit 0 only when every selected check passes.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import re
import subprocess
import sys
import tempfile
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
STATUS_CYCLE = ROOT / "tools" / "status_cycle.py"
CHECK_REGISTER_VISIBILITY = ROOT / "tools" / "check_register_visibility.py"
CHECK_RAID = ROOT / "DeliveryTemplate" / "check_raid.py"
FIXTURES = ROOT / "tools" / "proof-gate" / "fixtures"
BASELINE = ROOT / "tools" / "proof-gate" / "known_build_spec_issues.txt"
PRIVACY_BASELINE = ROOT / "tools" / "proof-gate" / "known_privacy_mentions.txt"
QUOTE_CACHE = GUIDE / "build-spec" / "examples" / "quotes" / "cache"
OWNER_PRIVACY_RE = re.compile(r"\b(?:ra" + r"jeev|kas" + r"at)\b", re.IGNORECASE)
REMOVED_RAID_RE = re.compile(r"raid/" + r"(?:open|closed)\.csv", re.IGNORECASE)
PRIVACY_RULES = (
    ("privacy_owner_name", OWNER_PRIVACY_RE),
    ("privacy_removed_raid_path", REMOVED_RAID_RE),
)
SPEC_DEPENDENCIES = {
    "DeliveryGuide/data/source/docsources.csv",
    "DeliveryGuide/data/source/acceptance-criteria.csv",
    "DeliveryGuide/data/source/decisions.csv",
    "DeliveryGuide/build-spec/build-profile.yaml",
}


def rel(path: Path) -> str:
    try:
        return path.resolve().relative_to(ROOT.resolve()).as_posix()
    except ValueError:
        return str(path)


def finding(code: str, target: str, message: str, fix: str) -> str:
    return f"ERROR {code} {target}: {message} | fix: {fix}"


def command_error(stderr: str | None, stdout: str | None, fallback: str) -> str:
    text = "\n".join(part for part in (stderr, stdout) if part)
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    return " ".join(lines[:3]) if lines else fallback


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


def finding_key(line: str) -> tuple[str, str] | None:
    parts = line.split()
    if len(parts) >= 3 and parts[0] in ("ERROR", "WARNING", "FAIL"):
        return parts[1], parts[2].rstrip(":")
    return None


def load_baseline() -> tuple[set[tuple[str, str]], set[str], str | None]:
    if not BASELINE.is_file():
        return set(), set(), finding("baseline_missing", rel(BASELINE), "known issues baseline is missing", "Restore the baseline file before running the proof gate.")
    known: set[tuple[str, str]] = set()
    quote_targets: set[str] = set()
    try:
        for raw in BASELINE.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#"):
                continue
            key = finding_key(line)
            if key:
                known.add(key)
                if key[0].startswith("quote_"):
                    quote_targets.add(key[1])
    except (OSError, UnicodeError) as exc:
        return set(), set(), finding("baseline_unreadable", rel(BASELINE), f"known issues baseline cannot be read ({exc})", "Restore the UTF-8 baseline file.")
    return known, quote_targets, None


def filter_known(output: str, known: set[tuple[str, str]], quote_targets: set[str]) -> tuple[list[str], int]:
    new: list[str] = []
    known_count = 0
    for line in output.splitlines():
        if not line.startswith(("ERROR ", "WARNING ")):
            continue
        key = finding_key(line)
        if key and (key in known or (key[0].startswith("quote_") and key[1] in quote_targets)):
            known_count += 1
        else:
            new.append(line.strip())
    return new, known_count


def csv_file_findings(path: Path) -> list[str]:
    label = rel(path)
    if not path.is_file():
        return [finding("csv_missing", label, "CSV file not found", "Restore the CSV file or fix the path.")]
    try:
        with path.open("r", encoding="utf-8", newline="") as handle:
            reader = csv.reader(handle, strict=True)
            try:
                rows = [(reader.line_num, row) for row in reader]
            except csv.Error as exc:
                return [finding("csv_parse", f"{label}:{reader.line_num}", f"CSV does not parse ({exc})", "Quote commas and quotes and keep one header plus complete rows.")]
    except UnicodeError as exc:
        return [finding("csv_parse", label, f"CSV is not valid UTF-8 ({exc})", "Save the CSV as UTF-8 text.")]
    except OSError as exc:
        return [finding("csv_parse", label, f"CSV cannot be read ({exc})", "Make the CSV readable.")]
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
    for directory in (DATA_SOURCE,):
        if directory.is_dir():
            paths.extend(sorted(directory.glob("*.csv")))
    status = ROOT / "runs" / "status.csv"
    if status.is_file():
        paths.append(status)
    return paths


def active_brief_paths(status_path: Path | None = None) -> tuple[list[Path], list[str]]:
    status = status_path or ROOT / "runs" / "status.csv"
    if not status.is_file():
        return [], []
    try:
        with status.open("r", encoding="utf-8", newline="") as handle:
            reader = csv.DictReader(handle, strict=True)
            fields = reader.fieldnames or []
            if "run" not in fields or "result" not in fields or "merge_commit" not in fields:
                return [], [finding("status_schema", rel(status), "status CSV is missing run, result or merge_commit columns", "Restore the runs/status.csv header.")]
            paths: list[Path] = []
            for row in reader:
                run = (row.get("run") or "").strip()
                merge = (row.get("merge_commit") or "").strip()
                result = (row.get("result") or "").strip().lower()
                if run and not merge and result != "stopped":
                    paths.append(ROOT / "runs" / run / "brief.yaml")
            return paths, []
    except (OSError, UnicodeError, csv.Error) as exc:
        return [], [finding("status_unreadable", rel(status), f"status CSV cannot be read ({exc})", "Fix runs/status.csv so it parses as UTF-8 CSV.")]


def changed_files(base: str) -> tuple[list[Path] | None, str | None]:
    proc = subprocess.run(
        ["git", "-C", str(ROOT), "diff", "--name-only", "--diff-filter=ACMR", f"{base}...HEAD"],
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        return None, command_error(proc.stderr, proc.stdout, "git diff failed without an error message")
    return [ROOT / line.strip() for line in proc.stdout.splitlines() if line.strip()], None


def brief_since(brief: Path) -> tuple[str | None, str | None]:
    proc = subprocess.run(
        ["git", "-C", str(ROOT), "log", "-1", "--format=%cs", "--", rel(brief)],
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        return None, command_error(proc.stderr, proc.stdout, "git log failed without an error message")
    value = proc.stdout.strip().splitlines()[0].strip() if proc.stdout.strip() else ""
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return None, command_error(proc.stderr, proc.stdout, "brief has no committed date")
    return value, None


def dedupe(paths: list[Path]) -> list[Path]:
    seen: set[str] = set()
    result: list[Path] = []
    for path in paths:
        key = str(path.resolve())
        if key not in seen:
            seen.add(key)
            result.append(path)
    return sorted(result, key=lambda p: rel(p))


def tracked_files() -> list[Path]:
    proc = subprocess.run(
        ["git", "-C", str(ROOT), "ls-files", "-z"],
        capture_output=True,
    )
    if proc.returncode != 0:
        return []
    paths: list[Path] = []
    for chunk in proc.stdout.split(b"\0"):
        if chunk:
            paths.append(ROOT / chunk.decode("utf-8", "surrogateescape"))
    return dedupe(paths)


def line_digest(line: str) -> str:
    return hashlib.sha256(line.strip().encode("utf-8")).hexdigest()[:12]


def load_privacy_baseline() -> tuple[dict[tuple[str, str, str], int], str | None]:
    if not PRIVACY_BASELINE.is_file():
        return {}, finding(
            "baseline_missing",
            rel(PRIVACY_BASELINE),
            "privacy mentions baseline is missing",
            "Restore tools/proof-gate/known_privacy_mentions.txt.",
        )
    baseline: dict[tuple[str, str, str], int] = {}
    try:
        for raw in PRIVACY_BASELINE.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#"):
                continue
            parts = line.split("|")
            if len(parts) != 4:
                return {}, finding(
                    "baseline_unreadable",
                    rel(PRIVACY_BASELINE),
                    "privacy baseline line must have rule|path|line_hash|count",
                    "Fix the baseline format or regenerate it.",
                )
            rule, path, digest, count_text = parts
            baseline[(rule, path, digest)] = int(count_text)
    except (OSError, UnicodeError, ValueError) as exc:
        return {}, finding(
            "baseline_unreadable",
            rel(PRIVACY_BASELINE),
            f"privacy mentions baseline cannot be read ({exc})",
            "Restore a valid UTF-8 privacy baseline.",
        )
    return baseline, None


def privacy_findings(
    paths: list[Path],
    baseline: dict[tuple[str, str, str], int] | None = None,
) -> list[str]:
    baselined = baseline or {}
    occurrences: dict[tuple[str, str, str], list[int]] = {}
    for path in dedupe(paths):
        if not path.is_file():
            continue
        try:
            text = path.read_text(encoding="utf-8")
        except (OSError, UnicodeError):
            continue
        path_label = rel(path)
        for line_no, line in enumerate(text.splitlines(), start=1):
            for rule, pattern in PRIVACY_RULES:
                if pattern.search(line):
                    key = (rule, path_label, line_digest(line))
                    occurrences.setdefault(key, []).append(line_no)
    findings: list[str] = []
    for key in sorted(occurrences):
        rule, path_label, _ = key
        line_numbers = occurrences[key]
        allowed = baselined.get(key, 0)
        for line_no in line_numbers[allowed:]:
            if rule == "privacy_owner_name":
                findings.append(
                    finding(
                        rule,
                        f"{path_label}:{line_no}",
                        "contains owner name",
                        "Remove the owner name and use a role label.",
                    )
                )
            else:
                findings.append(
                    finding(
                        rule,
                        f"{path_label}:{line_no}",
                        "references a removed public RAID path",
                        "Do not cite removed public RAID paths; point to the private RAID log without a public file path.",
                    )
                )
    return findings


def all_specs() -> list[Path]:
    return sorted((GUIDE / "build-spec" / "build-specs").glob("*.yaml"))


def report_result(name: str, ok: bool, output: str, fallback_target: str, results: list[tuple[str, bool, str]]) -> None:
    if ok:
        results.append((name, True, "pass"))
        return
    if output.strip():
        print(output.rstrip())
    if not has_standard_finding(output):
        print(finding(f"{name}_failed", fallback_target, f"{name} exited nonzero without a diagnostic", "Fix the checker output and rerun the proof gate."))
    results.append((name, False, "fail"))


def run_full_spec_scan(results: list[tuple[str, bool, str]]) -> None:
    known, quote_targets, baseline_error = load_baseline()
    if baseline_error:
        print(baseline_error)
        results.append(("check_spec_all", False, "fail"))
        results.append(("verify_quotes_all", False, "fail"))
        return

    new_findings: list[str] = []
    known_count = 0
    for spec in all_specs():
        rc, output = run_child([CHECK_SPEC, rel(spec), rel(DATA_SOURCE)])
        new, known_here = filter_known(output, known, quote_targets)
        known_count += known_here
        if new:
            new_findings.extend(new)
        elif rc != 0 and not any(line.startswith(("ERROR ", "WARNING ")) for line in output.splitlines()):
            new_findings.append(output.strip() or f"check_spec failed for {rel(spec)}")
    if new_findings:
        print("\n".join(new_findings))
        results.append(("check_spec_all", False, "fail"))
    else:
        results.append(("check_spec_all", True, f"{known_count} known, 0 new"))

    quote_specs = []
    for spec in all_specs():
        try:
            if "sourceQuotes:" in spec.read_text(encoding="utf-8"):
                quote_specs.append(spec)
        except (OSError, UnicodeError):
            quote_specs.append(spec)
    quote_new: list[str] = []
    quote_known = 0
    if quote_specs:
        rc, output = run_child([VERIFY_QUOTES, "--specs", *[rel(spec) for spec in quote_specs]])
        quote_new, quote_known = filter_known(output, known, quote_targets)
        if rc != 0 and not quote_new and not any(line.startswith(("ERROR ", "INFO ", "FAIL ")) for line in output.splitlines()):
            quote_new.append(output.strip() or "verify_quotes failed without a diagnostic")
    if quote_new:
        print("\n".join(quote_new))
        results.append(("verify_quotes_all", False, "fail"))
    else:
        results.append(("verify_quotes_all", True, f"{quote_known} known, 0 new"))


def self_test() -> int:
    cases: list[tuple[str, int, str, str]] = []

    brief = FIXTURES / "bad-brief" / "brief.yaml"
    since_file = FIXTURES / "bad-brief" / "since.txt"
    decisions = FIXTURES / "bad-brief" / "decisions.csv"
    since = since_file.read_text(encoding="utf-8").strip() if since_file.is_file() else "2026-12-30"
    rc, out = run_child([CHECK_BRIEF, "--brief", rel(brief), "--decisions", rel(decisions), "--since", since])
    cases.append(("bad-brief", rc, out, "ERROR decision_not_cited"))

    example_decisions = ROOT / "DeliveryTemplate" / "examples" / "brief-check" / "positive" / "decisions.csv"
    for fixture_name, expected in (
        ("brief-invalid-run-on", "ERROR brief_invalid_field brief.yaml:run_on.ide"),
        ("brief-open-decision", "ERROR decision_not_accepted brief.yaml:DEC-003"),
    ):
        fixture_brief = FIXTURES / fixture_name / "brief.yaml"
        rc, out = run_child([CHECK_BRIEF, "--brief", rel(fixture_brief), "--decisions", rel(example_decisions), "--since", since])
        cases.append((fixture_name, rc, out, expected))

    missing_fields = FIXTURES / "brief-missing-fields"
    rc, out = run_child([
        CHECK_BRIEF,
        "--brief", rel(missing_fields / "brief.yaml"),
        "--decisions", rel(missing_fields / "decisions.csv"),
        "--since", (missing_fields / "since.txt").read_text(encoding="utf-8").strip(),
    ])
    cases.append(("brief-missing-fields", rc, out, "ERROR brief_missing_field"))

    csv_file = FIXTURES / "bad-csv" / "broken.csv"
    csv_out = "\n".join(csv_file_findings(csv_file))
    cases.append(("bad-csv", 1 if csv_out else 0, csv_out, "ERROR csv_parse"))

    missing_copy = FIXTURES / "missing-copy-key"
    rc, out = run_child([CHECK_SCREENS, "--root", rel(missing_copy), "--mode", "draft"])
    cases.append(("missing-copy-key", rc, out, "ERROR missing_copy_key"))

    state_filler = FIXTURES / "state-filler"
    rc, out = run_child([CHECK_SCREENS, "--root", rel(state_filler), "--mode", "draft"])
    cases.append(("state-filler-trigger", rc, out, "ERROR state_filler_trigger"))
    cases.append(("state-filler-next-action", rc, out, "ERROR state_filler_next_action"))

    state_gap_text = FIXTURES / "state-gap-text"
    rc, out = run_child([CHECK_SCREENS, "--root", rel(state_gap_text), "--mode", "draft"])
    cases.append(("state-gap-text", rc, out, "ERROR state_gap_text"))

    bad_spec = FIXTURES / "bad-spec.yaml"
    rc, out = run_child([CHECK_SPEC, rel(bad_spec)])
    cases.append(("bad-spec", rc, out, "ERROR invalid_tool"))

    bad_quote = FIXTURES / "bad-quote.yaml"
    rc, out = run_child([VERIFY_QUOTES, "--specs", rel(bad_quote), "--cache", rel(QUOTE_CACHE)])
    cases.append(("bad-quote", rc, out, "ERROR quote_not_on_page"))

    for fixture_name, expected in (
        ("raid-missing-fields", "ERROR raid_missing_field"),
        ("raid-decision-needed", "ERROR raid_decision_needed"),
    ):
        fixture_dir = FIXTURES / fixture_name
        rc, out = run_child([
            CHECK_RAID,
            "--open", rel(fixture_dir / "open.csv"),
            "--closed", rel(fixture_dir / "closed.csv"),
        ])
        cases.append((fixture_name, rc, out, expected))

    with tempfile.TemporaryDirectory() as tmp:
        bad_status = Path(tmp) / "malformed.csv"
        bad_status.write_text('run,result,merge_commit\n"unclosed,row\n', encoding="utf-8")
        _, status_findings = active_brief_paths(bad_status)
        cases.append(("malformed-status", 1 if status_findings else 0, "\n".join(status_findings), "ERROR status_unreadable"))
        binary_status = Path(tmp) / "nonutf8.csv"
        binary_status.write_bytes(b"run,result,merge_commit\nWP-001,done,\xff\n")
        _, status_findings = active_brief_paths(binary_status)
        cases.append(("nonutf8-status", 1 if status_findings else 0, "\n".join(status_findings), "ERROR status_unreadable"))

        owner_leak = Path(tmp) / "owner-leak.md"
        owner_leak.write_text("Contact " + "Ra" + "jeev " + "Kas" + "at directly.\n", encoding="utf-8")
        owner_out = "\n".join(privacy_findings([owner_leak], {}))
        cases.append(("privacy-owner-name", 1 if "ERROR privacy_owner_name" in owner_out else 0, owner_out, "ERROR privacy_owner_name"))

        raid_leak = Path(tmp) / "raid-leak.md"
        raid_leak.write_text("See raid/" + "open.csv for details.\n", encoding="utf-8")
        raid_out = "\n".join(privacy_findings([raid_leak], {}))
        cases.append(("privacy-removed-raid-path", 1 if "ERROR privacy_removed_raid_path" in raid_out else 0, raid_out, "ERROR privacy_removed_raid_path"))

    git_message = command_error(" \n\t ", "", "git diff failed without an error message")
    cases.append(("git-empty-error", 1 if git_message.strip() else 0, git_message, "git diff failed without an error message"))

    failed = False
    for name, rc, out, expected in cases:
        if rc != 0 and expected in out:
            print(f"PASS proof_gate seeded_fixture {name}: caught {expected}")
        else:
            failed = True
            print(finding("seeded_fixture_not_caught", name, f"expected nonzero with {expected}; got exit {rc}", "Fix the wrapper or fixture so the seeded fault fails the gate."))
            if out.strip():
                print(out.rstrip())

    rc, out = run_child([STATUS_CYCLE, "--self-test"])
    if rc == 0:
        print("PASS proof_gate status_cycle_self_test")
    else:
        failed = True
        print(finding("status_cycle_self_test_failed", rel(STATUS_CYCLE), "status cycle self-test failed", "Fix tools/status_cycle.py until --self-test passes."))
        if out.strip():
            print(out.rstrip())
    print("RESULT: " + ("FAIL" if failed else "PASS"))
    return 1 if failed else 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Run the repository proof gate.")
    parser.add_argument("--self-test", action="store_true", help="run seeded failure fixtures and exit")
    parser.add_argument("--since", help="explicit decision cutoff date; default: git commit date of each brief")
    parser.add_argument("--base", help="git base ref; select changed run briefs, build specs and spec dependencies")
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

    # 1. Strict CSV parse gate on source registers and run status.
    csv_errors: list[str] = []
    targets = csv_targets()
    for path in targets:
        csv_errors.extend(csv_file_findings(path))
    if csv_errors:
        print("\n".join(csv_errors))
        results.append(("csv_parse", False, "fail"))
    else:
        results.append(("csv_parse", True, f"{len(targets)} files"))

    # 2. Changed-file privacy scan (all tracked files without --base) with baseline.
    privacy_targets = changed if args.base else tracked_files()
    privacy_baseline, privacy_baseline_error = load_privacy_baseline()
    if privacy_baseline_error:
        print(privacy_baseline_error)
        results.append(("privacy", False, "fail"))
    else:
        privacy_errors = privacy_findings(privacy_targets, privacy_baseline)
        if privacy_errors:
            print("\n".join(privacy_errors))
            results.append(("privacy", False, "fail"))
        else:
            results.append(("privacy", True, f"{len(privacy_targets)} files"))

    # 2. Existing checkers.
    rc, output = run_child([CHECK_SCREENS, "--root", "DeliveryGuide", "--mode", "publish"])
    report_result("check_screens", rc == 0, output, "DeliveryGuide", results)

    rc, output = run_child([VALIDATE_GUIDE])
    report_result("validate_guide", rc == 0, output, "DeliveryGuide", results)

    rc, output = run_child([CHECK_REGISTER_VISIBILITY])
    report_result("register_visibility", rc == 0, output, "DeliveryGuide registers", results)

    rc, output = run_child([
        CHECK_RAID,
        "--open", "DeliveryTemplate/raid/raid-open.csv",
        "--closed", "DeliveryTemplate/raid/raid-closed.csv",
    ])
    report_result("check_raid_templates", rc == 0, output, "DeliveryTemplate/raid", results)

    briefs: list[Path] = []
    if args.brief:
        briefs.extend(ROOT / value for value in args.brief)
    else:
        active_briefs, status_findings = active_brief_paths()
        for line in status_findings:
            print(line)
            results.append(("status", False, "fail"))
        briefs.extend(active_briefs)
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
        since = args.since
        if not since:
            since, error = brief_since(brief)
            if error:
                print(finding("brief_cutoff_unavailable", rel(brief), f"cannot determine the fixed decision cutoff ({error})", "Commit the brief or pass --since YYYY-MM-DD."))
                results.append((f"check_brief:{rel(brief)}", False, "fail"))
                continue
        rc, output = run_child([CHECK_BRIEF, "--brief", rel(brief), "--decisions", rel(DATA_SOURCE / "decisions.csv"), "--since", since])
        report_result(f"check_brief:{rel(brief)}", rc == 0, output, rel(brief), results)

    changed_rel = {rel(path) for path in changed}
    source_changed = any(path in SPEC_DEPENDENCIES for path in changed_rel)
    specs = [ROOT / value for value in args.spec]
    specs.extend(path for path in changed if re.fullmatch(r"DeliveryGuide/build-spec/build-specs/[^/]+\.yaml", rel(path)))
    specs = dedupe(specs)
    if not specs and not source_changed:
        results.append(("check_spec", True, "skipped: no changed specs or spec dependencies"))
        results.append(("verify_quotes", True, "skipped: no changed specs or spec dependencies"))
        print("SKIP proof_gate check_spec and verify_quotes: no changed specs or spec dependencies")
    else:
        if source_changed:
            run_full_spec_scan(results)
        if specs:
            for spec in specs:
                rc, output = run_child([CHECK_SPEC, rel(spec), rel(DATA_SOURCE)])
                report_result(f"check_spec:{rel(spec)}", rc == 0, output, rel(spec), results)
            rc, output = run_child([VERIFY_QUOTES, "--specs", *[rel(spec) for spec in specs]])
            report_result("verify_quotes", rc == 0, output, "build specs", results)

    status_args: list[object] = [STATUS_CYCLE, "--check"]
    if args.base:
        status_args.append("--freshness")
    rc, output = run_child(status_args)
    report_result("status_cycle", rc == 0, output, "runs/status.csv", results)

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
