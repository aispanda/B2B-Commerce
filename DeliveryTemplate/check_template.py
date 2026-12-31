#!/usr/bin/env python3
"""Check DeliveryTemplate completeness, headers, run config and hygiene.

Usage: uv run --with pyyaml python3 DeliveryTemplate/check_template.py [--reference <guide folder>]
Templates always keep one EXAMPLE row; in a product run real rows live in
DeliveryGuide/data/source/ and absent files print an INFO pending-stage line.
Default reference ../DeliveryGuide is used only with --reference or while runId is TODO.
Without a reference guide, headers are taken from templates/ and checked for presence and uniqueness.
Prints PASS/INFO lines and RESULT: PASS or FAIL. Exit 0 on PASS, 1 on FAIL.
"""
from __future__ import annotations

import argparse
import csv
import re
import subprocess
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent
REPO = BASE.parent

EXPECTED_HEADERS = {
    "acceptance-criteria.csv": ["id", "storyId", "personaId", "type", "tags", "scenario", "given", "when", "then", "expectedResult", "sourceIds", "verificationStatus", "status"],
    "capabilities.csv": ["id", "name", "primaryStageId", "route", "whatItDoes", "prerequisites", "limits", "relatedObjects", "sourceIds", "disposition", "reason", "decisionId", "evidenceStatus", "verificationStatus"],
    "dashboards.csv": ["id", "name", "audience", "purpose", "kpiIds", "reports", "sourceIds"],
    "data-entities.csv": ["id", "name", "apiName", "primaryStageId", "subcategory", "classification", "role", "meaning", "example", "notes", "sourceIds", "sourceUrl", "status"],
    "decisions.csv": ["id", "statement", "owner", "date", "status", "authority"],
    "enablers.csv": ["id", "name", "type", "enablesCapIds", "mechanism", "limits", "sourceIds", "status"],
    "external-screens.csv": ["id", "title", "route", "primaryStageId", "personaIds", "purpose", "keyStates", "relatedCapabilityIds", "dataEntityIds", "sourceIds", "status"],
    "journey-steps.csv": ["journeyId", "stepNo", "stageId", "storyId", "acId", "personaId", "handoff"],
    "journeys.csv": ["id", "name", "personaId", "narrative", "storyIds", "demoScenario", "journeyType", "trigger", "predictionSource", "thresholdOwner", "humanCheck", "fallback", "feedbackMeasure"],
    "kpis.csv": ["id", "name", "successFactor", "measures", "formula", "guardrail", "dataSource", "stageIds", "dashboardId", "sourceIds", "baseline", "target", "evidenceStatus", "verificationStatus"],
    "personas.csv": ["id", "name", "role", "goals", "challenges", "businessQuestions"],
    "docsources.csv": ["id", "title", "url", "versionOrState", "lastChecked", "supports", "limits", "category", "useFor", "topics", "authorityTier", "status"],
    "stages.csv": ["id", "name", "narrative", "primaryPersonaIds"],
    "stories.csv": ["id", "title", "stageId", "capabilityIds", "screenIds", "personaId", "asA", "iWant", "soThat", "scope", "outOfScope", "route", "requirementSource", "applicability", "evidenceStatus", "verificationStatus", "status", "statusReason"],
    "ui-copy.csv": ["key", "text", "notes"],
}

REQUIRED_FILES = [
    "README.md",
    "run.yaml",
    "pipeline.yaml",
    "rules.md",
    "sources-step.md",
    "handover-template.md",
    "check_template.py",
]
REPO_SETUP_FILES = [
    "repo-setup/LICENSE",
    "repo-setup/LICENSE-CODE",
    "repo-setup/SECURITY.md",
    "repo-setup/README.md",
    "repo-setup/CHECKLIST.md",
    "repo-setup/.github/workflows/security-scan.yml",
    "repo-setup/.github/dependabot.yml",
    "repo-setup/tools/check_repo_files.py",
]
RUN_KEYS = ["runId", "product", "release", "company", "sandbox", "sourceMode", "sourceSheets", "allowedSourceDomains", "platformProfile", "status"]
STAGE_IDS = [f"S{i}" for i in range(0, 12)]
STAGE_KEYS = ["id", "name", "owner", "input", "output", "template", "rules", "gate"]
REQUIRED_DOMAINS = [
    "help.salesforce.com",
    "developer.salesforce.com",
    "trailhead.salesforce.com",
    "architect.salesforce.com",
    "salesforce.com",
]
BARE_HOST_RE = re.compile(r"^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$")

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

    try:
        import yaml
    except ImportError:
        print("FAIL: PyYAML is required: uv run --with pyyaml python3 DeliveryTemplate/check_template.py")
        print("RESULT: FAIL")
        return 1

    run: dict = {}
    run_load_error = None
    try:
        loaded = yaml.safe_load((BASE / "run.yaml").read_text(encoding="utf-8"))
        run = loaded if isinstance(loaded, dict) else {}
    except Exception as exc:  # noqa: BLE001
        run_load_error = str(exc)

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
    elif run.get("runId") == "TODO":
        default = REPO / "DeliveryGuide"
        if default.is_dir():
            reference = default

    if reference is None:
        print("INFO: no reference guide, headers taken from templates/")

    checks: list[str] = []
    failures: list[str] = []
    if run_load_error is not None:
        failures.append(f"run.yaml parses: {run_load_error}")

    def check(ok: bool, msg: str) -> None:
        if ok:
            checks.append(msg)
        else:
            failures.append(msg)

    # Files and templates.
    for name in REQUIRED_FILES:
        check((BASE / name).is_file(), f"required file exists: {name}")
    for name in REPO_SETUP_FILES:
        check((BASE / name).is_file(), f"repo setup file exists: {name}")
    if (BASE / "repo-setup/LICENSE-CODE").is_file():
        code_license = (BASE / "repo-setup/LICENSE-CODE").read_text(encoding="utf-8")
        check("TODO" in code_license and "Copyright (c) 2026 TODO" in code_license, "repo-setup/LICENSE-CODE holder is TODO")
    if (BASE / "repo-setup/README.md").is_file():
        setup_readme = (BASE / "repo-setup/README.md").read_text(encoding="utf-8")
        check("Disclaimer" in setup_readme and "<repo-name>" in setup_readme, "repo-setup/README.md has Disclaimer snippet with <repo-name> placeholder")
    if (BASE / "repo-setup/CHECKLIST.md").is_file():
        checklist_text = (BASE / "repo-setup/CHECKLIST.md").read_text(encoding="utf-8")
        check("protect main" in checklist_text and "Scorecard" in checklist_text, "repo-setup/CHECKLIST.md lists branch ruleset and Scorecard expectation")
    platform_files = [
        "profiles/platform.template.yaml",
        "profiles/salesforce.yaml",
        "build-kit/build-profile.yaml",
        "build-kit/orchestration.yaml",
        "build-kit/ORCHESTRATION.md",
    ]
    for name in platform_files:
        check((BASE / name).is_file(), f"platform file exists: {name}")
    forbidden_platform_terms = ("Rajeev", "ABC Med", "55 specs")
    scan_paths = sorted((BASE / "build-kit").rglob("*")) if (BASE / "build-kit").is_dir() else []
    if (BASE / "profiles/platform.template.yaml").is_file():
        scan_paths.append(BASE / "profiles/platform.template.yaml")
    for path in scan_paths:
        if not path.is_file():
            continue
        text = path.read_text(encoding="utf-8")
        for term in forbidden_platform_terms:
            check(term not in text, f"{path.relative_to(BASE)} does not contain {term}")
    template_dir = BASE / "templates"
    actual_csv = sorted(p.name for p in template_dir.glob("*.csv")) if template_dir.is_dir() else []
    check(actual_csv == sorted(EXPECTED_HEADERS), f"templates contain exactly {len(EXPECTED_HEADERS)} CSV files")

    # run.yaml.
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
    domains = run.get("allowedSourceDomains")
    check(isinstance(domains, list) and bool(domains), "run.yaml allowedSourceDomains is a non-empty list")
    domain_list = domains if isinstance(domains, list) else []
    for domain in domain_list:
        check(isinstance(domain, str) and bool(BARE_HOST_RE.fullmatch(domain)), f"run.yaml allowed domain is a bare host name: {domain}")
    if run.get("runId") == "TODO":
        for domain in REQUIRED_DOMAINS:
            check(domain in domain_list, f"run.yaml allowed domain present: {domain}")
    platform_profile = run.get("platformProfile")
    if "platformProfile" in run:
        if not isinstance(platform_profile, str) or not platform_profile.strip():
            failures.append("run.yaml platformProfile must be TODO or a file under profiles/")
        elif platform_profile != "TODO":
            profile_path = BASE / platform_profile
            check(profile_path.is_file(), f"platformProfile file exists: {platform_profile}")
            template_profile = BASE / "profiles/platform.template.yaml"
            if profile_path.is_file() and template_profile.is_file():
                def nested_keys(obj: object, prefix: str = "") -> set[str]:
                    out: set[str] = set()
                    if isinstance(obj, dict):
                        for key, value in obj.items():
                            path = f"{prefix}.{key}" if prefix else str(key)
                            out.add(path)
                            if isinstance(value, dict):
                                out.update(nested_keys(value, path))
                    return out
                try:
                    expected_keys = nested_keys(yaml.safe_load(template_profile.read_text(encoding="utf-8")) or {})
                    actual_keys = nested_keys(yaml.safe_load(profile_path.read_text(encoding="utf-8")) or {})
                    missing = sorted(expected_keys - actual_keys)
                    check(not missing, f"platformProfile {platform_profile} carries every template key" + (f" (missing: {', '.join(missing)})" if missing else ""))
                except Exception as exc:  # noqa: BLE001
                    failures.append(f"platformProfile {platform_profile} parses: {exc}")

    # pipeline.yaml.
    pipe: dict = {}
    try:
        loaded = yaml.safe_load((BASE / "pipeline.yaml").read_text(encoding="utf-8"))
        pipe = loaded if isinstance(loaded, dict) else {}
    except Exception as exc:  # noqa: BLE001
        failures.append(f"pipeline.yaml parses: {exc}")
    stages = pipe.get("stages") if isinstance(pipe.get("stages"), list) else []
    check([s.get("id") for s in stages if isinstance(s, dict)] == STAGE_IDS, "pipeline stages are S0 to S11 in order")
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
            if str(rel).startswith(("templates/", "repo-setup/")):
                path = BASE / rel
            elif run.get("runId") == "TODO" and reference is not None:
                path = reference / rel
            else:
                path = REPO / rel
            check(path.exists(), f"{sid} template exists: {rel}")
        owners = str(stage.get("owner", ""))
        check("Agentic IDE" in owners and bool(re.search(r"Agentic IDE [A-F]\b", owners)), f"{sid} owner uses Agentic IDE label only")
    support = pipe.get("supportingTemplates") if isinstance(pipe.get("supportingTemplates"), list) else []
    for rel in support:
        check((BASE / rel).is_file(), f"supporting template exists: {rel}")

    # CSV headers: templates always keep one EXAMPLE row; product rows live in DeliveryGuide/data/source/.
    product_run = run.get("runId") != "TODO"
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
            expected = (source_header + [c for c in fallback if c not in source_header]) if source_header is not None else fallback
            origin = "reference DeliveryGuide source CSV" if source_header is not None else "brief header list"
            check(header == expected, f"{name} header matches {origin}")
        data_rows = rows[1:]
        marked_example = [bool(row) and (row[0].startswith("EXAMPLE-") or row[0].startswith("EXAMPLE.")) for row in data_rows]
        check(len(data_rows) == 1, f"{name} has exactly one EXAMPLE row in templates")
        check(marked_example == [True], f"{name} template sample row marked EXAMPLE")
        if product_run:
            real_path = REPO / "DeliveryGuide" / "data" / "source" / name
            if not real_path.is_file():
                print(f"INFO: {name} pending stage")
                continue
            with real_path.open(encoding="utf-8", newline="") as handle:
                real_rows = list(csv.reader(handle))
            real_header = real_rows[0] if real_rows else []
            real_data = real_rows[1:]
            real_marked = [bool(row) and (row[0].startswith("EXAMPLE-") or row[0].startswith("EXAMPLE.")) for row in real_data]
            check(real_header == header, f"{name} product data header matches templates/{name}")
            check(len(real_data) >= 1, f"{name} has at least one data row in DeliveryGuide/data/source")
            check(not any(real_marked), f"{name} product data has no EXAMPLE rows")

    # Template row rules that can be checked without a product dataset.
    def template_rows(name: str) -> list[dict]:
        with (template_dir / name).open(encoding="utf-8", newline="") as handle:
            return list(csv.DictReader(handle))

    def split_semicolon(value: str) -> list[str]:
        return [x.strip() for x in (value or "").split(";") if x.strip()]

    # IDs stay unique in each template table (deleted IDs are never reused in a live run).
    for name in EXPECTED_HEADERS:
        rows = template_rows(name)
        if name == "journey-steps.csv":
            keys = [(r.get("journeyId"), r.get("stepNo")) for r in rows]
        elif name == "ui-copy.csv":
            keys = [r.get("key") for r in rows]
        else:
            keys = [r.get("id") for r in rows]
        check(len(keys) == len(set(keys)), f"{name} template ids unique")

    stage_rows = template_rows("stages.csv")
    persona_rows = template_rows("personas.csv")
    journey_rows = template_rows("journeys.csv")
    decision_rows = template_rows("decisions.csv")
    kpi_rows = template_rows("kpis.csv")
    dashboard_rows = template_rows("dashboards.csv")
    entity_rows = template_rows("data-entities.csv")
    enabler_rows = template_rows("enablers.csv")

    check(all(bool(split_semicolon(r.get("primaryPersonaIds"))) for r in stage_rows), "stages template EXAMPLE row has primaryPersonaIds")
    check(all(r.get("type") in ("enabler", "nfr") for r in enabler_rows), "enablers template type is enabler or nfr")
    check(all(bool(split_semicolon(r.get("enablesCapIds"))) for r in enabler_rows), "enablers template EXAMPLE row has enablesCapIds")
    check(all(bool(split_semicolon(r.get("sourceIds"))) for r in enabler_rows), "enablers template EXAMPLE row has sourceIds")
    check(all((r.get("goals") or "").strip() and (r.get("challenges") or "").strip() for r in persona_rows), "personas template EXAMPLE row has goals and challenges")
    check(all((r.get("businessQuestions") or "").strip() for r in persona_rows), "personas template EXAMPLE row has businessQuestions")
    check(all((r.get("demoScenario") or "").strip() for r in journey_rows), "journeys template EXAMPLE row has demoScenario")
    open_decisions = [r for r in decision_rows if (r.get("status") or "").strip().lower() in ("open", "pending", "proposed")]
    check(all((r.get("owner") or "").strip() == "Owner (TBC)" for r in open_decisions), "open decisions template rows use owner Owner (TBC)")
    check(not any("TBD" in " ".join(r.values()) for r in decision_rows), "decisions template has no TBD placeholder")

    template_stage_ids = {r.get("id") for r in stage_rows}
    template_kpi_ids = {r.get("id") for r in kpi_rows}
    template_dash_ids = {r.get("id") for r in dashboard_rows}
    template_api_names = {r.get("apiName") for r in entity_rows if r.get("apiName")}
    for k in kpi_rows:
        kid = k.get("id")
        check(k.get("baseline") == "TODO" and k.get("target") == "TODO", f"kpis template {kid} baseline and target are TODO")
        stage_ids = split_semicolon(k.get("stageIds"))
        check(bool(stage_ids), f"kpis template {kid} has stageIds")
        for sid in stage_ids:
            check(sid in template_stage_ids, f"kpis template {kid} stageId resolves in stages template: {sid}")
        did = k.get("dashboardId")
        check(did in template_dash_ids, f"kpis template {kid} dashboardId resolves in dashboards template: {did}")
        if did in template_dash_ids:
            dash = next(r for r in dashboard_rows if r.get("id") == did)
            check(kid in split_semicolon(dash.get("kpiIds")), f"kpis template {kid} listed in dashboard kpiIds")
    for d in dashboard_rows:
        did = d.get("id")
        reports = split_semicolon(d.get("reports"))
        check(2 <= len(reports) <= 4, f"dashboards template {did} has 2 to 4 reports")
        for report in reports:
            parts = report.split(":", 1)
            ok = len(parts) == 2 and bool(parts[0].strip()) and bool(parts[1].strip())
            check(ok, f"dashboards template {did} report has name and object: {report}")
            if ok:
                check(parts[1].strip() in template_api_names, f"dashboards template {did} report object exists in data-entities template: {parts[1].strip()}")
        for kid in split_semicolon(d.get("kpiIds")):
            check(kid in template_kpi_ids, f"dashboards template {did} KPI resolves in kpis template: {kid}")
    for s in stage_rows:
        check(any(s.get("id") in split_semicolon(k.get("stageIds")) for k in kpi_rows), f"stages template {s.get('id')} has a KPI")
    check(any(r.get("status") == "Accepted" for r in decision_rows), "decisions template has an Accepted example decision")

    # Final rule markers in template text.
    for name in ("README.md", "rules.md", "pipeline.yaml", "templates/kpis.csv", "templates/dashboards.csv"):
        text = (BASE / name).read_text(encoding="utf-8").lower()
        check("provisional" not in text, f"{name} has no provisional marker")
    rules_text = (BASE / "rules.md").read_text(encoding="utf-8").lower()
    check("plain language pass" in rules_text, "rules.md has a plain language pass section")
    check("reporting and analytics" in rules_text, "rules.md has reporting and analytics coverage rule")
    check("deleted ids are never reused" in rules_text, "rules.md has deleted ID rule")
    check("owner (tbc)" in rules_text, "rules.md has open decision owner rule")
    check("demoscenario" in rules_text, "rules.md has demoScenario rule")
    check("team size" in rules_text, "rules.md has public content rule")
    checklist_text = (BASE / "repo-setup/CHECKLIST.md").read_text(encoding="utf-8").lower()
    check("scorecard" in checklist_text and "fuzzing" in checklist_text, "repo-setup/CHECKLIST.md has Scorecard expectation note")

    # Screen spec examples and negative diagnostics.
    screens_tool = BASE / "screen-spec" / "check_screens.py"
    screens_positive = BASE / "screen-spec" / "examples"
    screens_negative = screens_positive / "negative"
    screens_expected = screens_negative / "expected-diagnostics.txt"
    check(screens_tool.is_file(), "screen-spec checker exists: screen-spec/check_screens.py")
    check(screens_positive.is_dir(), "screen-spec examples exist")
    check(screens_negative.is_dir(), "screen-spec negative example exists")
    check(screens_expected.is_file(), "screen-spec negative expected diagnostics exist")
    if screens_tool.is_file() and screens_positive.is_dir():
        proc = subprocess.run(
            [sys.executable, str(screens_tool), "--root", str(screens_positive), "--mode", "publish"],
            capture_output=True, text=True,
        )
        ok = proc.returncode == 0 and not (proc.stdout or "").strip() and not (proc.stderr or "").strip()
        check(ok, "screen-spec examples pass check_screens.py")
        if not ok:
            failures.append(f"screen-spec examples output: {(proc.stdout or proc.stderr).strip()[:500]}")
    if screens_tool.is_file() and screens_negative.is_dir() and screens_expected.is_file():
        proc = subprocess.run(
            [sys.executable, str(screens_tool), "--root", str(screens_negative), "--mode", "publish"],
            capture_output=True, text=True,
        )
        expected = screens_expected.read_text(encoding="utf-8").strip()
        actual = (proc.stdout or "").strip()
        ok = proc.returncode == 1 and actual == expected and not (proc.stderr or "").strip()
        check(ok, "screen-spec negative example matches expected diagnostics exactly")
        if not ok:
            failures.append(f"screen-spec negative mismatch: exit {proc.returncode}; output {actual[:500]}")

    # Brief decision check examples.
    brief_tool = BASE / "check_brief.py"
    brief_examples = BASE / "examples" / "brief-check"
    brief_positive = brief_examples / "positive"
    brief_negative = brief_examples / "negative"
    check(brief_tool.is_file(), "brief decision checker exists: check_brief.py")
    check(brief_positive.is_dir(), "brief decision positive example exists")
    check(brief_negative.is_dir(), "brief decision negative example exists")
    if brief_tool.is_file() and brief_positive.is_dir():
        since = (brief_positive / "since.txt").read_text(encoding="utf-8").strip()
        proc = subprocess.run(
            [sys.executable, str(brief_tool), "--brief", str(brief_positive / "brief.yaml"), "--decisions", str(brief_positive / "decisions.csv"), "--since", since],
            capture_output=True, text=True,
        )
        ok = proc.returncode == 0 and not (proc.stdout or "").strip() and not (proc.stderr or "").strip()
        check(ok, "brief decision positive example passes check_brief.py")
        if not ok:
            failures.append(f"brief decision positive example output: {(proc.stdout or proc.stderr).strip()[:500]}")
    brief_expected = brief_negative / "expected-diagnostics.txt"
    if brief_tool.is_file() and brief_negative.is_dir() and brief_expected.is_file():
        since = (brief_negative / "since.txt").read_text(encoding="utf-8").strip()
        proc = subprocess.run(
            [sys.executable, str(brief_tool), "--brief", str(brief_negative / "brief.yaml"), "--decisions", str(brief_negative / "decisions.csv"), "--since", since],
            capture_output=True, text=True,
        )
        ok = proc.returncode == 1 and (proc.stdout or "").strip() == brief_expected.read_text(encoding="utf-8").strip() and not (proc.stderr or "").strip()
        check(ok, "brief decision negative example matches expected diagnostics exactly")
        if not ok:
            failures.append(f"brief decision negative mismatch: exit {proc.returncode}; output {(proc.stdout or '').strip()[:500]}")

    # Quote verifier examples (offline local html cache).
    quote_tool = BASE.parent / "DeliveryGuide" / "build-spec" / "verify_quotes.py"
    quote_examples = BASE.parent / "DeliveryGuide" / "build-spec" / "examples" / "quotes"
    quote_cache = quote_examples / "cache"
    check(quote_tool.is_file(), "quote verifier exists: DeliveryGuide/build-spec/verify_quotes.py")
    check((quote_examples / "positive.yaml").is_file(), "quote verifier positive example exists")
    check((quote_examples / "negative.yaml").is_file(), "quote verifier negative example exists")
    if quote_tool.is_file() and quote_examples.is_dir():
        proc = subprocess.run(
            [sys.executable, str(quote_tool), "--specs", str(quote_examples / "positive.yaml"), "--cache", str(quote_cache)],
            capture_output=True, text=True,
        )
        ok = proc.returncode == 0 and "PASS" in (proc.stdout or "") and not (proc.stderr or "").strip()
        check(ok, "quote verifier positive example passes")
        if not ok:
            failures.append(f"quote verifier positive output: {(proc.stdout or proc.stderr).strip()[:500]}")
        expected_path = quote_examples / "negative.expected.txt"
        if expected_path.is_file():
            proc = subprocess.run(
                [sys.executable, str(quote_tool), "--specs", str(quote_examples / "negative.yaml"), "--cache", str(quote_cache)],
                capture_output=True, text=True,
            )
            ok = proc.returncode == 1 and (proc.stdout or "").strip() == expected_path.read_text(encoding="utf-8").strip() and not (proc.stderr or "").strip()
            check(ok, "quote verifier negative example matches expected output")
            if not ok:
                failures.append(f"quote verifier negative mismatch: exit {proc.returncode}; output {(proc.stdout or '').strip()[:500]}")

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
