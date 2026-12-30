#!/usr/bin/env python3
"""Compute brief-to-merge status cycle times and check post-merge freshness.

Usage:
  python3 tools/status_cycle.py --write
  python3 tools/status_cycle.py --check [--freshness]
  python3 tools/status_cycle.py --self-test

runs/status.csv columns:
  run,result,pull_request,base,merge_commit,brief_at,merged_at,cycle_minutes

brief_at is the first commit that adds runs/<run>/brief.yaml, merged_at is the
merge commit time, and cycle_minutes is rounded to one decimal. --write fills
these fields and records a matching merge commit already present in history.
--freshness fails when a done run's pull request is merged in the current git
history but its status row still lacks the merge commit.
"""
from __future__ import annotations

import argparse
import csv
import os
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATUS_REL = Path("runs") / "status.csv"
FIELDS = [
    "run",
    "result",
    "pull_request",
    "base",
    "merge_commit",
    "brief_at",
    "merged_at",
    "cycle_minutes",
]


def finding(code: str, target: str, message: str, fix: str) -> str:
    return f"ERROR {code} {target}: {message} | fix: {fix}"


def git(repo: Path, *args: str) -> str:
    proc = subprocess.run(
        ["git", "-C", str(repo), *args],
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or proc.stdout.strip() or "git command failed")
    return proc.stdout


def iso_from_epoch(value: int) -> str:
    return datetime.fromtimestamp(value, timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def parse_iso(value: str) -> datetime | None:
    text = (value or "").strip()
    if not text:
        return None
    try:
        return datetime.strptime(text, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
    except ValueError:
        return None


def brief_epoch(repo: Path, run: str) -> int | None:
    rel = f"runs/{run}/brief.yaml"
    out = git(repo, "log", "--format=%ct", "--diff-filter=A", "--", rel)
    values = [int(line.strip()) for line in out.splitlines() if line.strip().isdigit()]
    return min(values) if values else None


def commit_epoch(repo: Path, sha: str) -> int:
    out = git(repo, "show", "-s", "--format=%ct", f"{sha}^{{commit}}").strip()
    return int(out)


def find_merge_commit(repo: Path, pr_number: int) -> tuple[str, int] | None:
    out = git(repo, "log", "HEAD", "--format=%H%x09%ct%x09%s")
    prefix = f"Merge pull request #{pr_number} "
    for line in out.splitlines():
        parts = line.split("\t", 2)
        if len(parts) != 3:
            continue
        sha, epoch, subject = parts
        if subject.startswith(prefix) or subject == f"Merge pull request #{pr_number}":
            return sha, int(epoch)
    return None


def format_minutes(seconds: int) -> str:
    return f"{seconds / 60:.1f}"


def read_status(path: Path) -> tuple[list[str], list[dict[str, str]]]:
    if not path.is_file():
        raise RuntimeError(f"status file not found: {path}")
    with path.open("r", encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle, strict=True)
        fieldnames = reader.fieldnames or []
        rows = list(reader)
    return fieldnames, rows


def write_status(path: Path, rows: list[dict[str, str]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=FIELDS, lineterminator="\n")
        writer.writeheader()
        for row in rows:
            writer.writerow({field: (row.get(field) or "").strip() for field in FIELDS})


def sync(repo: Path, status_path: Path) -> list[dict[str, str]]:
    _, rows = read_status(status_path)
    for row in rows:
        run = (row.get("run") or "").strip()
        result = (row.get("result") or "").strip().lower()
        pr = (row.get("pull_request") or "").strip()
        merge = (row.get("merge_commit") or "").strip()
        brief = brief_epoch(repo, run) if run else None
        row["brief_at"] = iso_from_epoch(brief) if brief is not None else (row.get("brief_at") or "").strip()

        if not merge and result == "done" and pr.isdigit():
            found = find_merge_commit(repo, int(pr))
            if found:
                merge = found[0]
        row["merge_commit"] = merge

        if merge:
            merged = commit_epoch(repo, merge)
            row["merged_at"] = iso_from_epoch(merged)
            row["cycle_minutes"] = format_minutes(merged - brief) if brief is not None else ""
        else:
            row["merged_at"] = ""
            row["cycle_minutes"] = ""
    write_status(status_path, rows)
    return rows


def check(repo: Path, status_path: Path, freshness: bool) -> list[str]:
    label = "runs/status.csv"
    try:
        fieldnames, rows = read_status(status_path)
    except (OSError, UnicodeError, csv.Error, RuntimeError) as exc:
        return [finding("status_unreadable", label, f"status file cannot be read ({exc})", "Fix runs/status.csv so it parses as UTF-8 CSV.")]
    missing_columns = [field for field in FIELDS if field not in fieldnames]
    if missing_columns:
        return [
            finding(
                "status_schema",
                label,
                f"missing column(s): {', '.join(missing_columns)}",
                "Run python3 tools/status_cycle.py --write and commit runs/status.csv.",
            )
        ]
    problems: list[str] = []
    for row in rows:
        run = (row.get("run") or "").strip()
        pr = (row.get("pull_request") or "").strip()
        result = (row.get("result") or "").strip().lower()
        merge = (row.get("merge_commit") or "").strip()
        if not run:
            problems.append(finding("status_missing_run", label, "row is missing run id", "Fill the run column."))
            continue

        brief = brief_epoch(repo, run)
        if brief is None:
            problems.append(
                finding(
                    "status_missing_brief",
                    f"{label}:{run}",
                    f"brief commit not found for runs/{run}/brief.yaml",
                    "Commit the brief before checking status.",
                )
            )
        else:
            expected_brief = iso_from_epoch(brief)
            if (row.get("brief_at") or "").strip() != expected_brief:
                problems.append(
                    finding(
                        "status_cycle_mismatch",
                        f"{label}:{run}:brief_at",
                        f"expected {expected_brief}, got {(row.get('brief_at') or '').strip() or '(blank)'}",
                        "Run python3 tools/status_cycle.py --write and commit runs/status.csv.",
                    )
                )

        if merge:
            try:
                merged = commit_epoch(repo, merge)
            except RuntimeError:
                problems.append(
                    finding(
                        "status_merge_invalid",
                        f"{label}:{run}:merge_commit",
                        f"merge commit {merge} is not in this repository",
                        "Fix merge_commit to the pull request merge commit on main.",
                    )
                )
                continue
            expected_merged = iso_from_epoch(merged)
            if (row.get("merged_at") or "").strip() != expected_merged:
                problems.append(
                    finding(
                        "status_cycle_mismatch",
                        f"{label}:{run}:merged_at",
                        f"expected {expected_merged}, got {(row.get('merged_at') or '').strip() or '(blank)'}",
                        "Run python3 tools/status_cycle.py --write and commit runs/status.csv.",
                    )
                )
            if brief is not None:
                expected_cycle = format_minutes(merged - brief)
                stored_cycle = (row.get("cycle_minutes") or "").strip()
                try:
                    matches = stored_cycle != "" and abs(float(stored_cycle) - float(expected_cycle)) <= 0.05
                except ValueError:
                    matches = False
                if not matches:
                    problems.append(
                        finding(
                            "status_cycle_mismatch",
                            f"{label}:{run}:cycle_minutes",
                            f"expected {expected_cycle}, got {stored_cycle or '(blank)'}",
                            "Run python3 tools/status_cycle.py --write and commit runs/status.csv.",
                        )
                    )
        else:
            if (row.get("merged_at") or "").strip():
                problems.append(
                    finding(
                        "status_cycle_mismatch",
                        f"{label}:{run}:merged_at",
                        "must be blank while merge_commit is blank",
                        "Run python3 tools/status_cycle.py --write and commit runs/status.csv.",
                    )
                )
            if (row.get("cycle_minutes") or "").strip():
                problems.append(
                    finding(
                        "status_cycle_mismatch",
                        f"{label}:{run}:cycle_minutes",
                        "must be blank while merge_commit is blank",
                        "Run python3 tools/status_cycle.py --write and commit runs/status.csv.",
                    )
                )
            if freshness and result == "done" and pr.isdigit():
                found = find_merge_commit(repo, int(pr))
                if found:
                    problems.append(
                        finding(
                            "status_stale",
                            f"{label}:{run}",
                            f"merged pull request #{pr} is not recorded in status.csv",
                            "Run python3 tools/status_cycle.py --write, regenerate STATE.md and commit both.",
                        )
                    )
    return problems


def run_git_commit(repo: Path, date: str, message: str) -> None:
    env = os.environ.copy()
    env["GIT_AUTHOR_DATE"] = date
    env["GIT_COMMITTER_DATE"] = date
    subprocess.run(
        ["git", "-C", str(repo), "add", "-A"],
        check=True,
        capture_output=True,
        text=True,
        env=env,
    )
    subprocess.run(
        ["git", "-C", str(repo), "commit", "-m", message],
        check=True,
        capture_output=True,
        text=True,
        env=env,
    )


def self_test() -> int:
    failed = False
    with tempfile.TemporaryDirectory() as tmp:
        repo = Path(tmp)
        subprocess.run(["git", "init", "-q", str(repo)], check=True)
        git(repo, "config", "user.email", "example@example.invalid")
        git(repo, "config", "user.name", "Example")
        brief = repo / "runs" / "EXAMPLE-1" / "brief.yaml"
        brief.parent.mkdir(parents=True, exist_ok=True)
        brief.write_text("run: EXAMPLE-1\n", encoding="utf-8")
        status = repo / "runs" / "status.csv"
        status.write_text(
            "run,result,pull_request,base,merge_commit,brief_at,merged_at,cycle_minutes\n"
            "EXAMPLE-1,done,1,0000000000000000000000000000000000000000,,,,\n",
            encoding="utf-8",
        )
        run_git_commit(repo, "2026-12-30T10:00:00Z", "EXAMPLE-1: add status row")
        (repo / "marker.txt").write_text("merged\n", encoding="utf-8")
        run_git_commit(repo, "2026-12-30T10:30:00Z", "Merge pull request #1 from example/example-1")

        rows = sync(repo, status)
        row = rows[0]
        if row.get("cycle_minutes") != "30.0" or not row.get("merge_commit"):
            failed = True
            print("ERROR status_cycle_self_test cycle: expected 30.0 minutes and a merge commit")
        else:
            print("PASS status_cycle self_test cycle time: 30.0 minutes")
        if check(repo, status, freshness=True):
            failed = True
            print("ERROR status_cycle_self_test fresh: synced status should pass")
        else:
            print("PASS status_cycle self_test fresh status passes")

        status.write_text(
            "run,result,pull_request,base,merge_commit,brief_at,merged_at,cycle_minutes\n"
            "EXAMPLE-1,done,1,0000000000000000000000000000000000000000,,2026-12-30T10:00:00Z,,\n",
            encoding="utf-8",
        )
        problems = check(repo, status, freshness=True)
        if not any("ERROR status_stale" in line for line in problems):
            failed = True
            print("ERROR status_cycle_self_test stale: expected ERROR status_stale")
            print("\n".join(problems))
        else:
            print("PASS status_cycle self_test stale status: caught ERROR status_stale")
    return 1 if failed else 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync and check brief-to-merge status cycle time.")
    parser.add_argument("--repo", default=str(ROOT), help="repository root")
    parser.add_argument("--status", default=None, help="status CSV path (default: <repo>/runs/status.csv)")
    parser.add_argument("--write", action="store_true", help="sync timestamps, cycle times and known merge commits")
    parser.add_argument("--check", action="store_true", help="check status timestamps and cycle times")
    parser.add_argument("--freshness", action="store_true", help="with --check, fail when a merged run still lacks its merge commit")
    parser.add_argument("--self-test", action="store_true", help="run isolated status cycle tests and exit")
    args = parser.parse_args()
    if args.self_test:
        return self_test()

    repo = Path(args.repo).resolve()
    status = Path(args.status).resolve() if args.status else repo / STATUS_REL
    try:
        if args.write:
            rows = sync(repo, status)
            print(f"PASS status_cycle: wrote {len(rows)} row(s) to {status}")
            return 0
        problems = check(repo, status, freshness=args.freshness)
    except (OSError, UnicodeError, csv.Error, RuntimeError) as exc:
        print(finding("status_unreadable", "runs/status.csv", str(exc), "Fix runs/status.csv and retry."))
        return 1
    if problems:
        for problem in problems:
            print(problem)
        return 1
    _, rows = read_status(status)
    print(f"PASS status_cycle: {len(rows)} row(s) match git history")
    return 0


if __name__ == "__main__":
    sys.exit(main())
