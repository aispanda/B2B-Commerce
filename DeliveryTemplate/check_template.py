#!/usr/bin/env python3
"""Check DeliveryTemplate completeness, headers, run config and hygiene.

Usage: uv run --with pyyaml python3 DeliveryTemplate/check_template.py [--reference <guide folder>]
Default reference is ../DeliveryGuide when it exists. Without a reference guide,
headers are taken from templates/ and checked for presence and uniqueness only.
Prints PASS lines and RESULT: PASS or FAIL. Exit 0 on PASS, 1 on FAIL.
"""
from __future__ import annotations

import argparse
import csv
import re
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent
REPO = BASE.parent

EXPECTED_HEADERS = {
    "acceptance-criteria.csv": ["id", "storyId", "type", "tags", "scenario", "given", "when", "then", "evidence", "sourceIds", "verificationStatus", "status"],
    "capabilities.csv": ["id", "name", "primaryStageId", "route", "whatItDoes", "prerequisites", "limits", "relatedObjects", "sourceIds", "disposition", "reason", "decisionId", "evidenceStatus", "verificationStatus"],
    "dashboards.csv": ["id", "name", "audience", "purpose", "kpiIds", "reports", "sourceIds"],
    "data-entities.csv": ["id", "name", "apiName", "primaryStageId", "subcategory", "classification", "role", "meaning", "example", "notes", "sourceIds", "sourceUrl", "status"],
    "decisions.csv": ["id", "statement", "owner", "date", "status", "authority"],
    "external-screens.csv": ["id", "title", "route", "primaryStageId", "personaIds", "purpose", "keyStates", "relatedCapabilityIds", "dataEntityIds", "sourceIds", "status"],
    "journey-steps.csv": ["journeyId", "stepNo", "stageId", "storyId", "acId", "personaId", "handoff"],
    "journeys.csv": ["id", "name", "personaId", "narrative", "storyIds", "demoScenario"],
    "kpis.csv": ["id", "name", "successFactor", "measures", "formula", "guardrail", "dataSource", "stageIds", "dashboardId", "sourceIds", "baseline", "target", "evidenceStatus", "verificationStatus"],
    "personas.csv": ["id", "name", "role", "goals", "challenges"],
    "sources.csv": ["id", "title", "url", "versionOrState", "lastChecked", "supports", "limits", "category", "useFor", "topics", "authorityTier", "status"],
    "stages.csv": ["id", "name", "narrative", "primaryPersonaIds"],
    "stories.csv": ["id", "title", "stageId", "capabilityIds", "screenIds", "personaId", "asA", "iWant", "soThat", "scope", "outOfScope", "route", "requirementSource", "applicability", "evidenceStatus", "verificationStatus", "status"],
    "ui-copy.csv": ["key", "text", "notes"],
}

REQUIRED_FILES = [
    "README.md",
    "run.yaml",
    "pipeline.yaml",
    "rules.md",
    "sources-step.md",
    "check_template.py",
]
RUN_KEYS = ["runId", "product", "release", "company", "sandbox", "sourceMode", "sourceSheets", "allowedSourceDomains", "status"]
STAGE_IDS = [f"S{i}" for i in range(1, 12)]
STAGE_KEYS = ["id", "name", "owner", "input", "output", "template", "rules", "gate"]
REQUIRED_DOMAINS = [
    "help.salesforce.com",
    "developer.salesforce.com",
    "trailhead.salesforce.com",
    "architect.salesforce.com",
    "salesforce.com",
]

# Same assembled fragments as DeliveryGuide/validate_guide.py, kept self contained for new repos.
_FORBIDDEN_PARTS = (
    ("cl", "aude", " duet"), ("cl", "aude"), ("open", "code"), ("open", " code"),
    ("deep", "seek"), ("deep", " seek"), ("as", "tra"), ("open", "claw"),
    ("med", "tronic"), ("mini", "med"),
)
FORBIDDEN_NAMES = tuple("".join(parts) for parts in _FORBIDDEN_PARTS)

_PRIVATE_PATH_PARTS = (("/Us", "ers/"), ("/priv", "ate/var/"), ("/ho", "me/"))
_PRIVATE_PATH_RE = "|".join("".join(parts) for parts in _PRIVATE_PATH_PARTS)
PRIVATE_PATTERNS = [
    (re.compile(_PRIVATE_PATH_RE), "absolute private path"),
    (re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"), "email"),
    (re.compile(r"\b00D[A-Za-z0-9]{12,15}\b"), "org id"),
]


def main() -> int:
    parser = argparse.ArgumentParser(description="Check DeliveryTemplate completeness and hygiene.")
    parser.add_argument("--reference", default=None, help="path to a reference DeliveryGuide folder")
    args = parser.parse_args()

    reference = None
    if args.reference is not None:
        candidate = Path(args.reference).expanduser()
        if not candidate.is_absolute():
            cwd_candidate = (Path.cwd() / candidate).resolve()
            candidate = cwd_candidate if cwd_candidate.exists() else (REPO / candidate).resolve()
        if not candidate.is_dir():
            print(f"FAIL: reference guide not found: {args.reference}")
            print("RESULT: FAIL")
            return 1
        reference = candidate
    else:
        default = REPO / "DeliveryGuide"
        if default.is_dir():
            reference = default

    if reference is None:
        print("INFO: no reference guide, headers taken from templates/")

    checks: list[str] = []
    failures: list[str] = []

    def check(ok: bool, msg: str) -> None:
        if ok:
            checks.append(msg)
        else:
            failures.append(msg)

    try:
        import yaml
    except ImportError:
        print("FAIL: PyYAML is required: uv run --with pyyaml python3 DeliveryTemplate/check_template.py")
        print("RESULT: FAIL")
        return 1

    # Files and templates.
    for name in REQUIRED_FILES:
        check((BASE / name).is_file(), f"required file exists: {name}")
    template_dir = BASE / "templates"
    actual_csv = sorted(p.name for p in template_dir.glob("*.csv")) if template_dir.is_dir() else []
    check(actual_csv == sorted(EXPECTED_HEADERS), f"templates contain exactly {len(EXPECTED_HEADERS)} CSV files")

    # run.yaml.
    run: dict = {}
    try:
        loaded = yaml.safe_load((BASE / "run.yaml").read_text(encoding="utf-8"))
        run = loaded if isinstance(loaded, dict) else {}
    except Exception as exc:  # noqa: BLE001
        failures.append(f"run.yaml parses: {exc}")
    for key in RUN_KEYS:
        check(key in run, f"run.yaml key present: {key}")
    sandbox = run.get("sandbox") if isinstance(run.get("sandbox"), dict) else {}
    for key in ("licenses", "features"):
        check(isinstance(sandbox.get(key), list), f"run.yaml sandbox.{key} is a list")
    check(run.get("status") == "DRAFT", "run.yaml status is DRAFT")
    check(run.get("sourceMode") in ("official-docs-only", "sheets"), "run.yaml sourceMode is official-docs-only or sheets")
    check(isinstance(run.get("sourceSheets"), list), "run.yaml sourceSheets is a list")
    if run.get("sourceMode") == "sheets":
        check(bool(run.get("sourceSheets")), "run.yaml sourceSheets filled when sourceMode is sheets")
    domains = run.get("allowedSourceDomains") if isinstance(run.get("allowedSourceDomains"), list) else []
    for domain in REQUIRED_DOMAINS:
        check(domain in domains, f"run.yaml allowed domain present: {domain}")

    # pipeline.yaml.
    pipe: dict = {}
    try:
        loaded = yaml.safe_load((BASE / "pipeline.yaml").read_text(encoding="utf-8"))
        pipe = loaded if isinstance(loaded, dict) else {}
    except Exception as exc:  # noqa: BLE001
        failures.append(f"pipeline.yaml parses: {exc}")
    stages = pipe.get("stages") if isinstance(pipe.get("stages"), list) else []
    check([s.get("id") for s in stages if isinstance(s, dict)] == STAGE_IDS, "pipeline stages are S1 to S11 in order")
    for stage in stages:
        if not isinstance(stage, dict):
            failures.append("pipeline stage is a mapping")
            continue
        sid = stage.get("id", "?")
        for key in STAGE_KEYS:
            value = stage.get(key)
            ok = bool(value) if isinstance(value, (list, str)) else value is not None
            check(ok, f"{sid} has {key}")
        templates = stage.get("template") if isinstance(stage.get("template"), list) else []
        for rel in templates:
            if str(rel).startswith("templates/"):
                path = BASE / rel
            elif reference is not None:
                path = reference / rel
            else:
                path = REPO / rel
            check(path.exists(), f"{sid} template exists: {rel}")
        owners = str(stage.get("owner", ""))
        check("Agentic IDE" in owners and bool(re.search(r"Agentic IDE [A-F]\b", owners)), f"{sid} owner uses Agentic IDE label only")
    support = pipe.get("supportingTemplates") if isinstance(pipe.get("supportingTemplates"), list) else []
    for rel in support:
        check((BASE / rel).is_file(), f"supporting template exists: {rel}")

    # CSV headers, one EXAMPLE row while template, and real rows after run start.
    for name, fallback in EXPECTED_HEADERS.items():
        path = template_dir / name
        if not path.is_file():
            continue
        with path.open(encoding="utf-8", newline="") as handle:
            rows = list(csv.reader(handle))
        header = rows[0] if rows else []
        if reference is None:
            check(bool(header) and all(header) and len(header) == len(set(header)), f"{name} header present and unique")
        else:
            source_header = None
            src = reference / "data" / "source" / name
            if src.is_file():
                with src.open(encoding="utf-8", newline="") as handle:
                    src_rows = list(csv.reader(handle))
                source_header = src_rows[0] if src_rows else None
            expected = source_header if source_header is not None else fallback
            origin = "reference DeliveryGuide source CSV" if source_header is not None else "brief header list"
            check(header == expected, f"{name} header matches {origin}")
        data_rows = rows[1:]
        marked_example = [bool(row) and (row[0].startswith("EXAMPLE-") or row[0].startswith("EXAMPLE.")) for row in data_rows]
        if run.get("runId") == "TODO":
            check(len(data_rows) == 1, f"{name} has one EXAMPLE row while runId is TODO")
            check(marked_example == [True], f"{name} sample row marked EXAMPLE")
        else:
            check(len(data_rows) >= 1, f"{name} has at least one data row")
            check(not any(marked_example), f"{name} EXAMPLE rows replaced after run start")

    # Forbidden names and hygiene on this folder.
    scanned = 0
    bad = []
    for path in sorted(BASE.rglob("*")):
        if not path.is_file() or any(part in {"__pycache__", ".git"} for part in path.parts):
            continue
        try:
            text = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        scanned += 1
        low = text.lower()
        for term in FORBIDDEN_NAMES:
            if term in low:
                bad.append(f"{path.relative_to(BASE)} contains forbidden name")
        for pattern, label in PRIVATE_PATTERNS:
            if pattern.search(text):
                bad.append(f"{path.relative_to(BASE)} contains {label}")
    check(not bad, f"forbidden names and private data absent from {scanned} files")
    for item in bad:
        failures.append(item)

    for line in checks:
        print("PASS: " + line)
    for line in failures:
        print("FAIL: " + line)
    print("RESULT: " + ("PASS" if not failures else "FAIL"))
    return 0 if not failures else 1


if __name__ == "__main__":
    sys.exit(main())
