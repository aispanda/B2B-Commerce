#!/usr/bin/env python3
"""Validate DeliveryGuide source CSVs and generated data. Stdlib only."""
import csv
import json
import re
import subprocess
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

from export_delivery_guide import build_llms, build_markdown, build_tokens_css

BASE = Path(__file__).resolve().parent
SRC = BASE / "data" / "source"
DATA_JSON = BASE / "data" / "delivery-guide-data.json"
TEMPLATE_MAP = SRC / "om-template-map.csv"
JOURNEYS = SRC / "journeys.csv"
JOURNEY_STEPS = SRC / "journey-steps.csv"
UI_COPY = SRC / "ui-copy.csv"
TOKENS_JSON = BASE / "design" / "tokens.json"
TOKENS_CSS = BASE / "design" / "tokens.css"
GUIDE_CSS = BASE / "guide.css"
INDEX_HTML = BASE / "index.html"
DELIVERY_MD = BASE / "delivery-guide.md"
LLMS_TXT = BASE / "llms.txt"
SCHEMA_MD = BASE / "data" / "SCHEMA.md"
_FORBIDDEN_PARTS = (
    ("cl", "aude", " duet"), ("cl", "aude"), ("open", "code"), ("open", " code"),
    ("deep", "seek"), ("deep", " seek"), ("as", "tra"), ("open", "claw"),
    ("med", "tronic"), ("mini", "med"),
)
FORBIDDEN_NAMES = tuple("".join(parts) for parts in _FORBIDDEN_PARTS)

PATTERNS = {
    "stages": r"STG-[A-Z0-9]+",
    "personas": r"PER-[A-Z0-9]+",
    "capabilities": r"CAP-\d{3}",
    "enablers": r"ENB-\d{3}",
    "stories": r"US-\d{3}",
    "acceptanceCriteria": r"US-\d{3}-AC-\d{2}",
    "screens": r"SCR-\d{3}",
    "dataEntities": r"(?:J\d{3}|EXT\d{2})",
    "decisions": r"DEC-\d{3}",
    "sources": r"SRC-\d{3}",
    "kpis": r"KPI-\d{3}",
    "dashboards": r"DB-[A-Z]+",
}
FILES = {
    "stages": "stages.csv",
    "personas": "personas.csv",
    "capabilities": "capabilities.csv",
    "enablers": "enablers.csv",
    "stories": "stories.csv",
    "acceptanceCriteria": "acceptance-criteria.csv",
    "screens": "external-screens.csv",
    "dataEntities": "data-entities.csv",
    "decisions": "decisions.csv",
    "sources": "docsources.csv",
    "kpis": "kpis.csv",
    "dashboards": "dashboards.csv",
}
VOCAB = {
    "route": {"OOTB", "Configurable", "License-gated", "Extension", "Constraint", "Build workflow", "Build integration"},
    "disposition": {"In scope", "Deferred", "Out of scope", "Not applicable"},
    "evidenceStatus": {"Documented", "Candidate"},
    "verificationStatus": {"NOT RUN"},
    "acType": {"Positive", "Negative", "Permission", "Failure", "Boundary"},
    "journeyType": {"regular", "ai"},
    "applicability": {"Industry", "Segment", "Region", "Fictional example"},
    "requirementSourcePrefix": ("DEC-",),
    "sourceCategory": {"Salesforce B2B Commerce", "Salesforce Order Management", "Salesforce Agentforce", "Salesforce Data 360", "Salesforce Service", "Salesforce Manufacturing", "Salesforce GitHub", "Industry standard", "Regulatory", "BA/process practice", "Independent research", "Project reference"},
    "sourceUseFor": {"capability-catalog", "requirements", "solution-design", "data-model", "story-authoring", "acceptance-criteria", "verification", "process-modeling", "industry-context"},
    "authorityTier": {"primary-official", "official-github", "standards", "regulatory", "independent-research", "practitioner", "project-reference"},
    "sourceStatus": {"active", "reference", "deferred", "excluded"},
    "screenStatus": {"active", "draft", "retired"},
    "dataEntityRole": {"Main", "Supporting"},
    "dataEntityClassification": {"Standard / system", "Change event (not record)", "Custom / packaged", "External record"},
    "storyStatus": {"DRAFT", "READY TO DESIGN", "READY TO BUILD", "BLOCKED", "BUILT", "TESTED"},
}
ENABLER_HEADER = ["id", "name", "type", "enablesCapIds", "mechanism", "limits", "sourceIds", "status"]
ENABLER_TYPES = {"enabler", "nfr"}
# Pending owner review: old rows CAP-001..059 and US-001..063 hit by the technical-term gate.
# They are not edited here; add {row_id: {allowed_term, ...}} only when the owner accepts one.
TECHNICAL_TERM_ALLOWLIST = {
}
ALLOWED_URLS = (
    "https://developer.salesforce.com/",
    "https://help.salesforce.com/",
    "https://trailhead.salesforce.com/",
    "https://cloud.mail.salesforce.com/b2bcommercepocketguide",
    "https://github.com/trailheadapps/",
    "https://github.com/forcedotcom/",
    "https://github.com/salesforce-ux/",
    "https://www.figma.com/design/6vQytVEZW30WU3yrSHApPu/",
    "https://github.com/OWASP/",
    "https://github.com/cucumber/",
    "https://github.com/bpmn-io/",
    "https://cucumber.io/docs/gherkin/",
    "https://cheatsheetseries.owasp.org/",
    "https://devguide.owasp.org/",
    "https://www.fda.gov/medical-devices/",
    "https://www.iiba.org/",
    "https://www.scrum.org/",
    "https://www.apqc.org/",
    "https://www.ascm.org/",
    "https://www.omg.org/spec/BPMN/",
    "https://baymard.com/industries/b2b-ecommerce-ux",
    "https://aispanda.github.io/B2B-Commerce/",
)
URL_RE = re.compile(r"https?://[^\s,;]+")
API_RE = re.compile(r"[A-Za-z0-9_]+__c")
GLOBAL_CLAIM_RE = re.compile(r"\bOrg-verified\b|Client-specific", re.I)
PASSED_RE = re.compile(r"\bPassed\b", re.I)
PLACEHOLDER_RE = re.compile(r"\.\.\.|\bTBD\b|<(?!(?:run id|UTC time|from|to|subject)>)[^>]+>", re.I)
NUMBER_RE = re.compile(r"(?<![A-Za-z0-9-])\d[\d,]*(?:\.\d+)?(?![A-Za-z0-9])")

def number_set(text):
    return {n.replace(",", "") for n in NUMBER_RE.findall(text or "")}


def read(name):
    with (SRC / name).open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def split_semicolon(v):
    return [x.strip() for x in (v or "").split(";") if x.strip()]


def split_pipe(v):
    return [x.strip() for x in (v or "").split("|") if x.strip()]


def decision_is_open(decision):
    status = (decision or {}).get("status") or ""
    return bool(status) and status != "Accepted" and not status.startswith("Superseded")


def load_technical_terms():
    template_dir = BASE.parent / "DeliveryTemplate"
    profile = None
    run_path = template_dir / "run.yaml"
    if run_path.is_file():
        for line in run_path.read_text(encoding="utf-8").splitlines():
            m = re.match(r"^\s*platformProfile:\s*([^\s#]+)", line)
            if m and m.group(1) != "TODO":
                profile = template_dir / m.group(1)
                break
    candidates = [profile] if profile else []
    candidates.append(template_dir / "profiles" / "salesforce.yaml")
    for path in candidates:
        if path and path.is_file():
            terms, in_list = [], False
            for raw in path.read_text(encoding="utf-8").splitlines():
                line = raw.split("#", 1)[0].rstrip()
                if not line.strip():
                    continue
                if re.match(r"^\s*technicalTerms:\s*$", line):
                    in_list = True
                    continue
                if in_list:
                    m = re.match(r"^\s+-\s+(.+?)\s*$", line)
                    if m:
                        term = m.group(1).strip().strip("'\"")
                        if term and term != "TODO":
                            terms.append(term)
                    elif not raw.startswith((" ", "\t")):
                        break
            if terms:
                return terms
    return []


def technical_term_hits(text, terms):
    hits = []
    for term in terms:
        pattern = r"(?<![A-Za-z0-9_])" + re.escape(term) + r"(?![A-Za-z0-9_])"
        if re.search(pattern, text or "", re.I):
            hits.append(term)
    return hits



class _IndexTextParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.violations = []

    def handle_starttag(self, tag, attrs):
        data_ui = any(k == "data-ui" for k, _ in attrs)
        parent_ui = self.stack[-1][1] if self.stack else False
        parent_skip = self.stack[-1][2] if self.stack else False
        skip = parent_skip or tag in ("script", "style", "noscript")
        self.stack.append((tag, parent_ui or data_ui, skip))

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        if not self.stack or self.stack[-1][1] or self.stack[-1][2]:
            return
        if data.strip():
            self.violations.append(data.strip())


def _hex_luminance(value):
    value = value.lstrip("#")
    if len(value) == 3:
        value = "".join(ch * 2 for ch in value)
    r, g, b = (int(value[i:i + 2], 16) / 255.0 for i in (0, 2, 4))
    def channel(c):
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)


def _contrast(fg, bg):
    hi, lo = max(_hex_luminance(fg), _hex_luminance(bg)), min(_hex_luminance(fg), _hex_luminance(bg))
    return (hi + 0.05) / (lo + 0.05)


def main():
    gaps_warn = "--gaps" in sys.argv[1:] and "warn" in sys.argv[1:]
    checks, failures, warnings = [], [], []

    def check(ok, msg):
        (checks if ok else failures).append(msg)

    tables = {k: read(v) for k, v in FILES.items()}
    ids = {k: {r["id"]: r for r in rows} for k, rows in tables.items()}
    technical_terms = load_technical_terms()
    check(bool(technical_terms), "technicalTerms loaded from the platform profile")

    # IDs and uniqueness
    for table, rows in tables.items():
        pat = PATTERNS[table]
        for row in rows:
            rid = row.get("id", "").strip()
            check(bool(re.fullmatch(pat, rid)), f"{table}: ID matches pattern: {rid or '<empty>'}")
        dupes = [k for k, c in Counter(r.get("id", "") for r in rows).items() if c > 1]
        check(not dupes, f"{table}: IDs unique" + (f" (dupes: {dupes})" if dupes else ""))

    check(bool(tables["enablers"]) and list(tables["enablers"][0].keys()) == ENABLER_HEADER, "enablers: header matches expected columns")
    for row in tables["enablers"]:
        eid = row["id"]
        check(bool((row.get("name") or "").strip()), f"{eid}: name present")
        check(row.get("type") in ENABLER_TYPES, f"{eid}: type is enabler or nfr")
        enables = split_semicolon(row.get("enablesCapIds"))
        in_scope_enables = [cid for cid in enables if ids["capabilities"].get(cid, {}).get("disposition") == "In scope"]
        for cid in enables:
            check(cid in ids["capabilities"], f"{eid}: enablesCapId resolves: {cid}")
        check(bool(in_scope_enables), f"{eid}: has at least one in-scope enablesCapId")
        sources = split_semicolon(row.get("sourceIds"))
        check(bool(sources), f"{eid}: has at least one sourceId")
        for sid in sources:
            check(sid in ids["sources"], f"{eid}: source resolves: {sid}")
            if sid in ids["sources"]:
                check(ids["sources"][sid].get("status") == "active", f"{eid}: source is active: {sid}")
        check(bool((row.get("mechanism") or "").strip()), f"{eid}: mechanism present")
        check(bool((row.get("limits") or "").strip()), f"{eid}: limits present")
        check(bool((row.get("status") or "").strip()), f"{eid}: status present")

    # Link resolution and vocabularies
    for row in tables["stages"]:
        for pid in split_semicolon(row.get("primaryPersonaIds")):
            check(pid in ids["personas"], f"stages: {row['id']} persona resolves: {pid}")

    for row in tables["capabilities"]:
        cid = row["id"]
        allowed = TECHNICAL_TERM_ALLOWLIST.get(cid, set())
        hits = [t for t in technical_term_hits(row.get("name"), technical_terms) if t not in allowed]
        check(not hits, f"{cid}: capability name has no technical term" + (f" (found: {', '.join(hits)})" if hits else ""))
        check(row.get("primaryStageId") in ids["stages"], f"{cid}: primaryStageId resolves")
        check(row.get("route") in VOCAB["route"], f"{cid}: route in closed vocabulary")
        check(row.get("disposition") in VOCAB["disposition"], f"{cid}: disposition in closed vocabulary")
        check(row.get("evidenceStatus") in VOCAB["evidenceStatus"], f"{cid}: evidenceStatus allowed for public build")
        check(row.get("verificationStatus") in VOCAB["verificationStatus"], f"{cid}: verificationStatus allowed for public build")
        source_ids = split_semicolon(row.get("sourceIds"))
        check(bool(source_ids), f"{cid}: has at least one sourceId")
        for sid in source_ids:
            check(sid in ids["sources"], f"{cid}: source resolves: {sid}")
        if row.get("decisionId"):
            check(row["decisionId"] in ids["decisions"], f"{cid}: decisionId resolves")
        if row.get("disposition") != "In scope":
            check(bool((row.get("reason") or "").strip() or (row.get("decisionId") or "").strip()), f"{cid}: non-in-scope has reason or decision")

    for row in tables["screens"]:
        sid = row["id"]
        check(bool((row.get("title") or "").strip()), f"{sid}: title present")
        check(bool((row.get("route") or "").strip()), f"{sid}: route present")
        check(bool((row.get("purpose") or "").strip()), f"{sid}: purpose present")
        check(bool(split_semicolon(row.get("keyStates"))), f"{sid}: keyStates present")
        check(row.get("primaryStageId") in ids["stages"], f"{sid}: primaryStageId resolves")
        for pid in split_semicolon(row.get("personaIds")):
            check(pid in ids["personas"], f"{sid}: persona resolves: {pid}")
        for cid in split_semicolon(row.get("relatedCapabilityIds")):
            check(cid in ids["capabilities"], f"{sid}: capability resolves: {cid}")
        entity_ids = split_semicolon(row.get("dataEntityIds"))
        for eid in entity_ids:
            check(eid in ids["dataEntities"], f"{sid}: data entity resolves: {eid}")
        for ref in split_semicolon(row.get("sourceIds")):
            check(ref in ids["sources"], f"{sid}: source resolves: {ref}")
        check(row.get("status") in VOCAB["screenStatus"], f"{sid}: status in vocabulary")

    for row in tables["dataEntities"]:
        eid = row["id"]
        check(bool((row.get("name") or "").strip()), f"{eid}: name present")
        if row.get("classification") != "External record":
            check(bool((row.get("apiName") or "").strip()), f"{eid}: apiName present")
        check(row.get("primaryStageId") in ids["stages"], f"{eid}: primaryStageId resolves")
        check(row.get("role") in VOCAB["dataEntityRole"], f"{eid}: role in vocabulary")
        check(row.get("classification") in VOCAB["dataEntityClassification"], f"{eid}: classification in vocabulary")
        check(bool((row.get("meaning") or "").strip()), f"{eid}: meaning present")
        refs = split_semicolon(row.get("sourceIds"))
        check(bool(refs), f"{eid}: has sourceIds")
        for ref in refs:
            check(ref in ids["sources"], f"{eid}: source resolves: {ref}")
        check(row.get("status") in VOCAB["screenStatus"], f"{eid}: status in vocabulary")
        source_url = (row.get("sourceUrl") or "").strip()
        if row.get("classification") not in ("External record", "Custom / packaged"):
            check(bool(source_url), f"{eid}: sourceUrl present")
        if source_url:
            check(source_url.startswith(ALLOWED_URLS), f"{eid}: sourceUrl on allowlist")

    story_ids = ids["stories"]
    for row in tables["stories"]:
        sid = row["id"]
        allowed = TECHNICAL_TERM_ALLOWLIST.get(sid, set())
        for field_name in ("title", "iWant", "soThat"):
            hits = [t for t in technical_term_hits(row.get(field_name), technical_terms) if t not in allowed]
            check(not hits, f"{sid}: {field_name} has no technical term" + (f" (found: {', '.join(hits)})" if hits else ""))
        check(row.get("stageId") in ids["stages"], f"{sid}: stageId resolves")
        check(row.get("personaId") in ids["personas"], f"{sid}: personaId resolves")
        caps = split_semicolon(row.get("capabilityIds"))
        check(bool(caps), f"{sid}: has at least one capability")
        for cid in caps:
            check(cid in ids["capabilities"], f"{sid}: capability resolves: {cid}")
        for scr in split_semicolon(row.get("screenIds")):
            check(scr in ids["screens"], f"{sid}: screen resolves: {scr}")
            if scr in ids["screens"]:
                check(bool(set(caps) & set(split_semicolon(ids["screens"][scr].get("relatedCapabilityIds")))), f"{sid}: screen {scr} relates to at least one story capability")
                check(row.get("personaId") in split_semicolon(ids["screens"][scr].get("personaIds")), f"{sid}: persona is a persona of screen {scr}")
        if caps:
            check(row.get("stageId") in {ids["capabilities"][c].get("primaryStageId") for c in caps if c in ids["capabilities"]}, f"{sid}: stageId matches at least one capability stage")
        st = ids["stages"].get(row.get("stageId"), {})
        check(row.get("personaId") in split_semicolon(st.get("primaryPersonaIds")), f"{sid}: personaId allowed in stage")
        check(row.get("route") in VOCAB["route"], f"{sid}: route in vocabulary")
        check(row.get("evidenceStatus") in VOCAB["evidenceStatus"], f"{sid}: evidenceStatus allowed")
        check(row.get("verificationStatus") in VOCAB["verificationStatus"], f"{sid}: verificationStatus allowed")
        story_status = (row.get("status") or "").strip()
        check(story_status in VOCAB["storyStatus"], f"{sid}: status in closed vocabulary")
        reason = (row.get("statusReason") or "").strip()
        if story_status != "TESTED":
            check(bool(reason), f"{sid}: statusReason present")
        check(len(reason) <= 60, f"{sid}: statusReason at most 60 characters")
        check("\n" not in reason and "\r" not in reason, f"{sid}: statusReason is one line")
        if story_status == "READY TO BUILD":
            spec_path = BASE / "build-spec" / "build-specs" / f"{sid}.yaml"
            check(spec_path.is_file(), f"{sid}: READY TO BUILD requires a build spec")
            check(row.get("evidenceStatus") == "Documented", f"{sid}: READY TO BUILD requires evidenceStatus Documented")
            linked_open = []
            req_id = (row.get("requirementSource") or "").strip()
            if decision_is_open(ids["decisions"].get(req_id)):
                linked_open.append(req_id)
            for cid in caps:
                cap_dec_id = (ids["capabilities"].get(cid, {}).get("decisionId") or "").strip()
                if cap_dec_id and decision_is_open(ids["decisions"].get(cap_dec_id)) and cap_dec_id not in linked_open:
                    linked_open.append(cap_dec_id)
            check(not linked_open, f"{sid}: READY TO BUILD has no linked open decision" + (f" (linked: {', '.join(linked_open)})" if linked_open else ""))
            if spec_path.is_file():
                try:
                    result = subprocess.run(
                        [sys.executable, str(BASE / "build-spec" / "check_spec.py"), str(spec_path), str(SRC)],
                        capture_output=True, text=True,
                    )
                    detail = ""
                    if result.returncode:
                        lines = [line for line in result.stdout.splitlines() if line.strip()]
                        detail = " (" + (lines[-1] if lines else f"exit {result.returncode}") + ")"
                    check(result.returncode == 0, f"{sid}: READY TO BUILD requires check_spec to pass" + detail)
                except OSError as exc:
                    check(False, f"{sid}: READY TO BUILD check_spec could not run: {exc}")
        if story_status in ("BUILT", "TESTED"):
            run_record = BASE.parent / "runs" / sid / "run.jsonl"
            check(run_record.is_file(), f"{sid}: {story_status} requires a run record")
        req = (row.get("requirementSource") or "").strip()
        check(bool(req) and req.startswith(VOCAB["requirementSourcePrefix"]) and req in ids["decisions"], f"{sid}: requirementSource resolves to a decision")
        if req in ids["decisions"]:
            check(ids["decisions"][req].get("status") == "Accepted", f"{sid}: requirementSource decision is Accepted")
        check(row.get("applicability") in VOCAB["applicability"], f"{sid}: applicability in closed vocabulary")
        as_a, iw, stt = (row.get("asA") or ""), (row.get("iWant") or ""), (row.get("soThat") or "")
        check(bool(as_a.strip()), f"{sid}: asA present")
        check(bool(iw.strip()), f"{sid}: iWant present")
        check(bool(stt.strip()), f"{sid}: soThat present")
        check(iw.startswith("to "), f"{sid}: iWant starts with 'to '")
        for field_name, val in (("asA", as_a), ("iWant", iw), ("soThat", stt)):
            check(not re.match(r"^(as\b|i want\b|so that\b)", val.strip(), re.I), f"{sid}: {field_name} repeats sentence prefix")
        check(not stt.endswith("."), f"{sid}: soThat has no trailing period")
        cap_text = ""
        for cid in caps:
            cap = ids["capabilities"].get(cid, {})
            cap_text += " " + " ".join(cap.get(k, "") for k in ("name", "whatItDoes", "prerequisites", "limits"))
        allowed_nums = number_set(cap_text)
        for f in ("scope", "outOfScope"):
            extra = number_set(row.get(f)) - allowed_nums
            check(not extra, f"{sid}.{f}: numbers {sorted(extra)} come from capability text")
        caps_by_story = [ac for ac in tables["acceptanceCriteria"] if ac.get("storyId") == sid]
        no_ac_blocked = (row.get("status") or "").strip() == "BLOCKED" and (row.get("statusReason") or "").strip().lower() == "no ac"
        if not no_ac_blocked:
            cap_count = max(1, len(caps))
            by_persona = {}
            for ac in caps_by_story:
                key = ac.get("personaId") or ""
                by_persona[key] = by_persona.get(key, 0) + 1
            check(
                2 <= len(caps_by_story) and all(n <= 5 * cap_count for n in by_persona.values()),
                f"{sid}: has 2 to 5 acceptance criteria per capability per persona",
            )
            types = {ac.get("type") for ac in caps_by_story}
            check("Positive" in types, f"{sid}: has at least one Positive AC")
        # Negative/Failure/Permission is expected where a cited source supports one; otherwise it is a named gap.

    for row in tables["acceptanceCriteria"]:
        aid = row["id"]
        check(row.get("storyId") in story_ids, f"{aid}: storyId resolves")
        check(row.get("personaId") in ids["personas"], f"{aid}: personaId resolves")
        check(aid.startswith((row.get("storyId") or "") + "-AC-"), f"{aid}: AC ID matches story prefix")
        check(row.get("type") in VOCAB["acType"], f"{aid}: AC type in vocabulary")
        expected_tag = "@" + (row.get("type") or "").lower()
        check(expected_tag in (row.get("tags") or "").split(), f"{aid}: tags match AC type")
        check("|" not in (row.get("when") or ""), f"{aid}: one When per AC")
        for field in ("given", "when", "then"):
            parts = (row.get(field) or "").split("|")
            check(len(parts) > 0 and all(p.strip() for p in parts), f"{aid}: {field} has no empty segments")
        check(bool((row.get("expectedResult") or "").strip()), f"{aid}: expectedResult non-empty")
        check(bool((row.get("scenario") or "").strip()), f"{aid}: scenario non-empty")
        story_row = ids["stories"].get(row.get("storyId"), {})
        ac_cap_text = ""
        for cid in split_semicolon(story_row.get("capabilityIds")):
            cap = ids["capabilities"].get(cid, {})
            ac_cap_text += " " + " ".join(cap.get(k, "") for k in ("name", "whatItDoes", "prerequisites", "limits"))
        ac_allowed_nums = number_set(ac_cap_text)
        for f in ("given", "when", "then", "expectedResult"):
            extra = number_set(row.get(f)) - ac_allowed_nums
            check(not extra, f"{aid}.{f}: numbers {sorted(extra)} come from capability text")
        allowed_refs = set()
        for cid in split_semicolon(story_row.get("capabilityIds")):
            allowed_refs.update(split_semicolon(ids["capabilities"].get(cid, {}).get("sourceIds")))
        for scr in split_semicolon(story_row.get("screenIds")):
            allowed_refs.update(split_semicolon(ids["screens"].get(scr, {}).get("sourceIds")))
        refs = split_semicolon(row.get("sourceIds"))
        check(bool(refs), f"{aid}: has sourceIds")
        for ref in refs:
            check(ref in ids["sources"], f"{aid}: sourceId resolves: {ref}")
            if ref in ids["sources"]:
                check(ids["sources"][ref].get("status") == "active", f"{aid}: sourceId is active: {ref}")
            check(ref in allowed_refs, f"{aid}: sourceId is in story capability/screen source union: {ref}")
        check(row.get("verificationStatus") in VOCAB["verificationStatus"], f"{aid}: verificationStatus allowed")

    for cap in tables["capabilities"]:
        if cap.get("disposition") == "In scope":
            covered = [s for s in tables["stories"] if cap["id"] in split_semicolon(s.get("capabilityIds"))]
            if covered or gaps_warn:
                if covered:
                    check(True, f"{cap['id']}: in-scope capability has at least one story")
                else:
                    warnings.append(f"{cap['id']}: in-scope capability has no story yet (warning by --gaps warn)")
            else:
                check(False, f"{cap['id']}: in-scope capability has at least one story")

    # URLs and public build hygiene
    all_rows = [(t, r) for t, rows in tables.items() for r in rows]
    for table, row in all_rows:
        for col, val in row.items():
            if PLACEHOLDER_RE.search(val or ""):
                check(False, f"{table}.{row.get('id')}.{col}: placeholder remains")
    for row in tables["sources"]:
        url = (row.get("url") or "").strip()
        check(url.startswith(ALLOWED_URLS), f"source {row['id']}: URL on allowlist")
        check(bool((row.get("lastChecked") or "").strip()), f"source {row['id']}: lastChecked present")
        check(bool((row.get("versionOrState") or "").strip()), f"source {row['id']}: versionOrState present")
        check(row.get("category") in VOCAB["sourceCategory"], f"source {row['id']}: category in vocabulary")
        check(row.get("authorityTier") in VOCAB["authorityTier"], f"source {row['id']}: authorityTier in vocabulary")
        check(row.get("status") in VOCAB["sourceStatus"], f"source {row['id']}: status in vocabulary")
        uses = split_semicolon(row.get("useFor"))
        check(bool(uses) and all(u in VOCAB["sourceUseFor"] for u in uses), f"source {row['id']}: useFor values valid")
        check(bool(split_semicolon(row.get("topics"))), f"source {row['id']}: topics present")

    for table, row in all_rows:
        for col, val in row.items():
            for url in URL_RE.findall(val or ""):
                check(url.startswith(ALLOWED_URLS), f"{table}.{row.get('id')}.{col}: URL on allowlist")
                if table != "sources" and not (table == "dataEntities" and col == "sourceUrl"):
                    check(False, f"{table}.{row.get('id')}.{col}: raw URL outside docsources.csv")
            if GLOBAL_CLAIM_RE.search(val or ""):
                check(False, f"{table}.{row.get('id')}.{col}: public-build claim term found")
            if col in ("verificationStatus", "evidenceStatus") and PASSED_RE.search(val or ""):
                check(False, f"{table}.{row.get('id')}.{col}: Passed is not allowed in public status")
            if table == "dataEntities" and row.get("classification") in ("Custom / packaged", "External record"):
                continue
            if API_RE.search(val or "") and "__c" in (val or "").lower() and "candidate" not in (val or "").lower() and "[open]" not in (val or "").lower():
                check(False, f"{table}.{row.get('id')}.{col}: __c name not marked candidate/open")

    # Optional local denylist: never committed, checked only when present.
    deny = BASE / "data" / "denylist.local.txt"
    if deny.is_file():
        terms = [ln.strip().lower() for ln in deny.read_text(encoding="utf-8", errors="replace").splitlines() if ln.strip() and not ln.strip().startswith("#")]
        for table, row in all_rows:
            joined = " ".join((v or "").lower() for v in row.values())
            for term in terms:
                check(term not in joined, f"{table}.{row.get('id')}: denylist check")
    else:
        checks.append("denylist: SKIPPED (data/denylist.local.txt absent)")

    # Optional Order Management flow-template coverage map
    if TEMPLATE_MAP.is_file():
        with TEMPLATE_MAP.open(encoding="utf-8", newline="") as f:
            map_rows = list(csv.DictReader(f))
        expected_map = ["templateId", "name", "disposition", "capabilityId", "storyIds", "decisionId", "sourceIds", "reason"]
        check(bool(map_rows) and list(map_rows[0].keys()) == expected_map, "om-template-map: header matches expected columns")
        seen_templates = set()
        for row in map_rows:
            tid = (row.get("templateId") or "").strip()
            check(bool(re.fullmatch(r"T\d{2}", tid)), f"om-template-map: templateId valid: {tid or '<empty>'}")
            check(tid not in seen_templates, f"om-template-map: templateId unique: {tid}")
            seen_templates.add(tid)
            disp = row.get("disposition")
            check(disp in {"Capability", "Subflow", "OutOfScope", "Deferred"}, f"om-template-map: {tid} disposition valid")
            if disp in ("OutOfScope", "Deferred"):
                check(bool((row.get("reason") or "").strip()), f"om-template-map: {tid} non-scope row has reason")
            check(bool((row.get("name") or "").strip()), f"om-template-map: {tid} name present")
            cap = (row.get("capabilityId") or "").strip()
            if cap:
                check(cap in ids["capabilities"], f"om-template-map: {tid} capabilityId resolves")
            if disp in ("Capability", "Subflow"):
                check(bool(cap), f"om-template-map: {tid} mapped row has capabilityId")
            for sid in split_semicolon(row.get("storyIds")):
                check(sid in ids["stories"], f"om-template-map: {tid} storyId resolves: {sid}")
            if disp == "Capability":
                check(bool(split_semicolon(row.get("storyIds"))), f"om-template-map: {tid} Capability row has storyIds")
            did = (row.get("decisionId") or "").strip()
            if did:
                check(did in ids["decisions"], f"om-template-map: {tid} decisionId resolves: {did}")
            for sid in split_semicolon(row.get("sourceIds")):
                check(sid in ids["sources"], f"om-template-map: {tid} sourceId resolves: {sid}")
    else:
        checks.append("om-template-map: SKIPPED (file absent)")

    # Optional end to end journeys (process flow and scenarios)
    if JOURNEYS.is_file() and JOURNEY_STEPS.is_file():
        with JOURNEYS.open(encoding="utf-8", newline="") as f:
            jrows = list(csv.DictReader(f))
        with JOURNEY_STEPS.open(encoding="utf-8", newline="") as f:
            srows = list(csv.DictReader(f))
        journey_header = ["id", "name", "personaId", "narrative", "storyIds", "demoScenario", "journeyType", "trigger", "predictionSource", "thresholdOwner", "humanCheck", "fallback", "feedbackMeasure"]
        journey_ai_fields = ["trigger", "predictionSource", "thresholdOwner", "humanCheck", "fallback", "feedbackMeasure"]
        check(bool(jrows) and list(jrows[0].keys()) == journey_header, "journeys: header matches expected columns")
        check(bool(srows) and list(srows[0].keys()) == ["journeyId", "stepNo", "stageId", "storyId", "acId", "personaId", "handoff"], "journey-steps: header matches expected columns")
        story_by_id = {s["id"]: s for s in tables["stories"]}
        stage_by_id = {s["id"]: s for s in tables["stages"]}
        ac_by_id = {a["id"]: a for a in tables["acceptanceCriteria"]}
        jids = set()
        for j in jrows:
            jid = (j.get("id") or "").strip()
            check(bool(re.fullmatch(r"JRN-\d{2}", jid)), f"journeys: id valid: {jid or '<empty>'}")
            check(jid not in jids, f"journeys: id unique: {jid}")
            jids.add(jid)
            check(bool((j.get("name") or "").strip()) and bool((j.get("narrative") or "").strip()), f"journeys: {jid} name and narrative present")
            check(j.get("personaId") in ids["personas"], f"journeys: {jid} personaId resolves")
            check(j.get("journeyType") in VOCAB["journeyType"], f"journeys: {jid} journeyType allowed")
            if j.get("journeyType") == "ai":
                for col in journey_ai_fields:
                    check(bool((j.get(col) or "").strip()), f"journeys: {jid} {col} present for ai journey")
            elif j.get("journeyType") == "regular":
                for col in journey_ai_fields:
                    check(not (j.get(col) or "").strip(), f"journeys: {jid} {col} blank for regular journey")
            step_stories = []
            for r in srows:
                if r.get("journeyId") == jid and r.get("storyId") not in step_stories:
                    step_stories.append(r.get("storyId"))
            check(split_semicolon(j.get("storyIds")) == step_stories, f"journeys: {jid} storyIds match steps in order")
        last = {}
        for r in srows:
            jid, key = r.get("journeyId"), f"{r.get('journeyId')}#{r.get('stepNo')}"
            check(jid in jids, f"journey-steps: {key} journeyId resolves")
            try:
                n = int(r.get("stepNo") or "")
            except ValueError:
                n = -1
            check(n == last.get(jid, 0) + 1, f"journey-steps: {key} stepNo is next in sequence")
            last[jid] = n
            ac = ac_by_id.get(r.get("acId"))
            check(ac is not None, f"journey-steps: {key} acId resolves: {r.get('acId')}")
            if ac:
                check(ac.get("storyId") == r.get("storyId"), f"journey-steps: {key} acId belongs to storyId")
                check(ac.get("type") in ("Positive", "Boundary"), f"journey-steps: {key} uses a Positive or Boundary AC")
                check(ac.get("personaId") == r.get("personaId"), f"journey-steps: {key} personaId matches AC personaId")
            st = story_by_id.get(r.get("storyId"))
            check(st is not None, f"journey-steps: {key} storyId resolves")
            check(r.get("personaId") in ids["personas"], f"journey-steps: {key} personaId resolves")
            if st:
                check(st.get("stageId") == r.get("stageId"), f"journey-steps: {key} stageId matches story")
                stage = stage_by_id.get(st.get("stageId"), {})
                check(r.get("personaId") in split_semicolon(stage.get("primaryPersonaIds")), f"journey-steps: {key} personaId allowed in stage")
            check(bool((r.get("handoff") or "").strip()), f"journey-steps: {key} handoff present")
        in_journey = {r.get("storyId") for r in srows}
        for st in tables["stories"]:
            if st.get("status", "").lower() in ("deferred", "out of scope"):
                continue
            if st.get("status") == "BLOCKED" and (st.get("statusReason") or "").strip().lower() == "no ac":
                continue
            check(st["id"] in in_journey, f"journeys: {st['id']} is mapped to a journey step")
        print(f"Journeys: {len(jrows)} journeys, {len(srows)} steps, {len(in_journey)}/{len(tables['stories'])} stories in a journey")
    else:
        checks.append("journeys: SKIPPED (files absent)")

    # KPIs and dashboards
    kpi_header = ["id", "name", "successFactor", "measures", "formula", "guardrail", "dataSource", "stageIds", "dashboardId", "sourceIds", "baseline", "target", "evidenceStatus", "verificationStatus"]
    dash_header = ["id", "name", "audience", "purpose", "kpiIds", "reports", "sourceIds"]
    kpi_rows = tables["kpis"]
    dash_rows = tables["dashboards"]
    check(bool(kpi_rows) and list(kpi_rows[0].keys()) == kpi_header, "kpis: header matches expected columns")
    check(bool(dash_rows) and list(dash_rows[0].keys()) == dash_header, "dashboards: header matches expected columns")
    api_names = {row.get("apiName") for row in tables["dataEntities"]}
    kpi_by_id = ids["kpis"]
    dash_by_id = ids["dashboards"]
    stage_ids = set(ids["stages"])
    for d in dash_rows:
        did = d["id"]
        check(bool((d.get("name") or "").strip()) and bool((d.get("audience") or "").strip()) and bool((d.get("purpose") or "").strip()), f"{did}: name, audience and purpose present")
        dk = split_semicolon(d.get("kpiIds"))
        check(bool(dk), f"{did}: has at least one KPI")
        for kid in dk:
            check(kid in kpi_by_id, f"{did}: KPI resolves: {kid}")
            if kid in kpi_by_id:
                check(kpi_by_id[kid].get("dashboardId") == did, f"{did}: KPI {kid} dashboardId points back")
        reports = split_semicolon(d.get("reports"))
        check(2 <= len(reports) <= 4, f"{did}: has 2 to 4 reports")
        for report in reports:
            parts = report.split(":", 1)
            check(len(parts) == 2 and bool(parts[0].strip()) and bool(parts[1].strip()), f"{did}: report has name and primary object: {report}")
            if len(parts) == 2:
                check(parts[1].strip() in api_names, f"{did}: report object exists in data-entities: {parts[1].strip()}")
        for sid in split_semicolon(d.get("sourceIds")):
            check(sid in ids["sources"], f"{did}: source resolves: {sid}")
            if sid in ids["sources"]:
                check(ids["sources"][sid].get("status") == "active", f"{did}: source is active: {sid}")
    stages_with_kpis = set()
    for k in kpi_rows:
        kid = k["id"]
        check(bool((k.get("name") or "").strip()), f"{kid}: name present")
        check(bool((k.get("successFactor") or "").strip()), f"{kid}: successFactor present")
        check(bool((k.get("measures") or "").strip()), f"{kid}: measures present")
        check(bool((k.get("formula") or "").strip()), f"{kid}: formula present")
        check(bool((k.get("guardrail") or "").strip()), f"{kid}: guardrail present")
        check(bool((k.get("dataSource") or "").strip()), f"{kid}: dataSource present")
        check(k.get("dashboardId") in dash_by_id, f"{kid}: dashboardId resolves")
        if k.get("dashboardId") in dash_by_id:
            check(kid in split_semicolon(dash_by_id[k["dashboardId"]].get("kpiIds")), f"{kid}: listed in dashboard kpiIds")
        kstages = split_semicolon(k.get("stageIds"))
        check(bool(kstages), f"{kid}: has at least one stageId")
        for sid in kstages:
            check(sid in stage_ids, f"{kid}: stageId resolves: {sid}")
            if sid in stage_ids:
                stages_with_kpis.add(sid)
        for sid in split_semicolon(k.get("sourceIds")):
            check(sid in ids["sources"], f"{kid}: sourceId resolves: {sid}")
            if sid in ids["sources"]:
                check(ids["sources"][sid].get("status") == "active", f"{kid}: sourceId is active: {sid}")
        check(k.get("baseline") == "TODO", f"{kid}: baseline is TODO")
        check(k.get("target") == "TODO", f"{kid}: target is TODO")
        check(k.get("evidenceStatus") in VOCAB["evidenceStatus"], f"{kid}: evidenceStatus allowed")
        check(k.get("verificationStatus") in VOCAB["verificationStatus"], f"{kid}: verificationStatus allowed")
    for stage in tables["stages"]:
        check(stage["id"] in stages_with_kpis, f"stages: {stage['id']} has at least one KPI")
    for story in tables["stories"]:
        check(story.get("stageId") in stages_with_kpis, f"stories: {story['id']} reaches a KPI through its stage")
    for cap in tables["capabilities"]:
        check(cap.get("primaryStageId") in stages_with_kpis, f"capabilities: {cap['id']} reaches a KPI through its stage")
    if JOURNEYS.is_file() and JOURNEY_STEPS.is_file():
        kpi_jrows = read("journeys.csv")
        kpi_srows = read("journey-steps.csv")
        for j in kpi_jrows:
            jid = j.get("id", "")
            j_stages = {r.get("stageId") for r in kpi_srows if r.get("journeyId") == jid}
            check(bool(j_stages & stages_with_kpis), f"journeys: {jid} has at least one KPI through its steps")
        print(f"KPIs: {len(kpi_rows)} KPIs, {len(dash_rows)} dashboards, {len(stages_with_kpis)}/{len(tables['stages'])} stages, {len(kpi_jrows)}/{len(kpi_jrows)} journeys reach a KPI, {len(tables['stories'])} stories, {len(tables['capabilities'])} capabilities")
    else:
        check(False, "kpis: journeys and journey steps needed to check KPI reach")

    # Generated JSON check
    check(DATA_JSON.is_file(), "generated delivery-guide-data.json exists")
    if DATA_JSON.is_file():
        try:
            payload = json.loads(DATA_JSON.read_text(encoding="utf-8"))
            meta_counts = payload.get("meta", {}).get("counts", {})
            in_scope = len([c for c in tables["capabilities"] if c.get("disposition") == "In scope"])
            covered = len([c for c in tables["capabilities"] if c.get("disposition") == "In scope" and any(c["id"] in split_semicolon(s.get("capabilityIds")) for s in tables["stories"])])
            gaps = len([c for c in tables["capabilities"] if c.get("disposition") == "In scope" and not any(c["id"] in split_semicolon(s.get("capabilityIds")) for s in tables["stories"])])
            check(meta_counts.get("stories") == len(tables["stories"]), "generated JSON story count matches")
            check(meta_counts.get("enablers") == len(tables["enablers"]), "generated JSON enabler count matches")
            check(meta_counts.get("acceptanceCriteria") == len(tables["acceptanceCriteria"]), "generated JSON AC count matches")
            check(meta_counts.get("screens") == len(tables["screens"]), "generated JSON screen count matches")
            for key, filename in (("screenStates", "screen-states.csv"), ("components", "components.csv"), ("dataPoints", "data-points.csv")):
                register_path = SRC / filename
                csv_rows = []
                if register_path.is_file():
                    with register_path.open(encoding="utf-8", newline="") as handle:
                        csv_rows = list(csv.DictReader(handle))
                check(isinstance(payload.get(key), list) and len(payload.get(key)) == len(csv_rows), f"generated JSON {key} array matches {filename}")
                check(meta_counts.get(key) == len(csv_rows), f"generated JSON {key} count matches")
            check(meta_counts.get("dataEntities") == len(tables["dataEntities"]), "generated JSON data entity count matches")
            check(meta_counts.get("kpis") == len(tables["kpis"]), "generated JSON KPI count matches")
            check(meta_counts.get("dashboards") == len(tables["dashboards"]), "generated JSON dashboard count matches")
            check(not (gaps and meta_counts.get("gapCount") == 0), "generated JSON gap count honest")
            if DELIVERY_MD.is_file():
                check(DELIVERY_MD.read_text(encoding="utf-8") == build_markdown(payload), "delivery-guide.md matches a fresh export of the JSON")
            else:
                check(False, "delivery-guide.md exists")
            if LLMS_TXT.is_file():
                check(LLMS_TXT.read_text(encoding="utf-8") == build_llms(payload), "llms.txt matches a fresh export of the JSON and ui-copy")
            else:
                check(False, "llms.txt exists")
            check(SCHEMA_MD.is_file(), "data/SCHEMA.md exists")
            print(f"Coverage: {covered}/{in_scope} in-scope capabilities covered; gaps={gaps}; stories={len(tables['stories'])}; ACs={len(tables['acceptanceCriteria'])}")
        except Exception as exc:
            check(False, f"generated JSON parses: {exc}")

    # Public hygiene: no assistant/model/private-repo names in public files
    bad = []
    scan_roots = [BASE, BASE.parent / "tools" / "page-gate"]
    for root in scan_roots:
        if not root.is_dir():
            continue
        for path in sorted(root.rglob("*")):
            if not path.is_file() or "__pycache__" in path.parts or "runs" in path.parts or "node_modules" in path.parts or "failures" in path.parts or path.name == "validate_guide.py":
                continue
            try:
                text = path.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                continue
            low = text.lower()
            for term in FORBIDDEN_NAMES:
                if term in low:
                    bad.append(f"{path.relative_to(BASE.parent)} contains {term!r}")
    for item in bad:
        failures.append("public hygiene: " + item)
    check(not bad, "public hygiene: no forbidden assistant, model or private-repo names under DeliveryGuide")

    # ui-copy.csv and UI key checks (U01-U05 simplified)
    ui_keys = []
    if UI_COPY.is_file():
        with UI_COPY.open(encoding="utf-8", newline="") as f:
            ui_rows = list(csv.DictReader(f))
        check(bool(ui_rows) and list(ui_rows[0].keys()) == ["key", "text", "notes"], "ui-copy: header matches key,text,notes")
        seen = set()
        for row in ui_rows:
            key, text = (row.get("key") or "").strip(), (row.get("text") or "").strip()
            check(bool(key), "ui-copy: key present")
            if key:
                check(key not in seen, f"ui-copy: key unique: {key}")
                seen.add(key)
                ui_keys.append(key)
            check(bool(text), f"ui-copy: text present: {key or '<empty>'}")
        ui_key_set = set(ui_keys)
        used = set()
        for name in ("guide.js", "components.js", "index.html"):
            path = BASE / name
            if not path.is_file():
                continue
            text = path.read_text(encoding="utf-8")
            for m in re.finditer(r"\bt\(\s*(['\"])([^'\"]+)\1", text):
                used.add(m.group(2))
            for m in re.finditer(r"\bplural\(\s*(['\"])([^'\"]+)\1", text):
                base = m.group(2)
                used.add(base + ".one")
                used.add(base + ".other")
            for m in re.finditer(r'data-ui="([^"]+)"', text):
                used.add(m.group(1))
        export_text = (BASE / "export_delivery_guide.py").read_text(encoding="utf-8")
        for key in ui_key_set:
            if '"' + key + '"' in export_text or "'" + key + "'" in export_text:
                used.add(key)
        missing = sorted(k for k in used if k not in ui_key_set)
        for key in missing:
            failures.append(f"ui-copy: missing key used by page: {key}")
        check(not missing, "ui-copy: every t() and data-ui key exists")
        unused = sorted(k for k in ui_key_set if k not in used)
        for key in unused:
            warnings.append(f"ui-copy: key not used: {key}")
        check(True, "ui-copy: unused key warning check ran")
    else:
        check(False, "ui-copy.csv exists")

    # index.html must have no visible text outside data-ui elements
    if INDEX_HTML.is_file():
        index_text = INDEX_HTML.read_text(encoding="utf-8")
        index_text = re.sub(r"<!-- ui:noscript:start -->.*?<!-- ui:noscript:end -->", "", index_text, flags=re.S)
        parser = _IndexTextParser()
        parser.feed(index_text)
        for item in parser.violations:
            failures.append(f"index.html: visible text outside data-ui element: {item!r}")
        check(not parser.violations, "index.html: no visible text outside data-ui elements")
    else:
        check(False, "index.html exists")

    # Design tokens, generated CSS, token-only guide.css and contrast
    if TOKENS_JSON.is_file() and TOKENS_CSS.is_file() and GUIDE_CSS.is_file():
        tokens = json.loads(TOKENS_JSON.read_text(encoding="utf-8"))
        expected_css = build_tokens_css(tokens)
        check(TOKENS_CSS.read_text(encoding="utf-8") == expected_css, "tokens.css matches a fresh export of tokens.json")
        css = re.sub(r"/\*.*?\*/", "", GUIDE_CSS.read_text(encoding="utf-8"), flags=re.S)
        media_pres = re.findall(r"@media\s*([^{]+)\{", css)
        media_px = set()
        for pre in media_pres:
            media_px.update(re.findall(r"(\d+(?:\.\d+)?px)", pre))
        bp_md = tokens.get("breakpoint", {}).get("md", {}).get("$value", "")
        bp_sm = tokens.get("breakpoint", {}).get("sm", {}).get("$value", "")
        check(media_px == {bp_md, bp_sm}, f"guide.css: @media breakpoints match tokens.json ({bp_md}, {bp_sm})")
        scan = re.sub(r"@media\s*[^{]+\{", "{", css)
        color_hits = re.findall(r"#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(", scan)
        check(not color_hits, "guide.css: no colour literals outside @media" + (f" ({sorted(set(color_hits))[:5]})" if color_hits else ""))
        px_hits = re.findall(r"(?<![\w-])\d*\.?\d+(?:px|rem)\b", scan)
        check(not px_hits, "guide.css: no px or rem literals outside @media" + (f" ({sorted(set(px_hits))[:5]})" if px_hits else ""))
        colors = {k: v.get("$value") for k, v in tokens.get("color", {}).items() if isinstance(v, dict)}
        text_keys = [k for k in colors if k == "ink" or k == "ink-muted" or k.endswith("-ink") or k == "accent"]
        contrast_bad = []
        for fg in text_keys:
            for bg in ("bg", "surface"):
                if colors.get(fg, "").startswith("#") and colors.get(bg, "").startswith("#"):
                    ratio = _contrast(colors[fg], colors[bg])
                    if ratio < 4.5:
                        contrast_bad.append(f"{fg} on {bg} {ratio:.2f}")
        for fg, bg in (("on-accent", "accent"), ("on-accent", "accent-ink")):
            if colors.get(fg, "").startswith("#") and colors.get(bg, "").startswith("#"):
                ratio = _contrast(colors[fg], colors[bg])
                if ratio < 4.5:
                    contrast_bad.append(f"{fg} on {bg} {ratio:.2f}")
        check(not contrast_bad, "tokens.json: text and accent contrast meets AA 4.5:1" + (f" ({contrast_bad[:5]})" if contrast_bad else ""))
    else:
        check(False, "design/tokens.json, design/tokens.css and guide.css exist")

    # Screen registers: run the reusable checker only when a guide has screen rows.
    if any((SRC / name).is_file() for name in ("components.csv", "data-points.csv", "screen-states.csv")):
        screen_checker = BASE.parent / "DeliveryTemplate" / "screen-spec" / "check_screens.py"
        if not screen_checker.is_file():
            failures.append("screen-spec: missing DeliveryTemplate/screen-spec/check_screens.py")
            check(False, "screen-spec: publish check passes when screen registers exist")
        else:
            proc = subprocess.run(
                [sys.executable, str(screen_checker), "--root", str(BASE), "--mode", "publish"],
                capture_output=True, text=True,
            )
            ok = proc.returncode == 0
            if not ok:
                for line in (proc.stdout or "").splitlines():
                    if line.strip():
                        failures.append("screen-spec: " + line.strip())
                if (proc.stderr or "").strip():
                    failures.append("screen-spec: " + proc.stderr.strip().splitlines()[0])
            check(ok, "screen-spec: publish check passes when screen registers exist")

    for line in warnings:
        print("WARN: " + line)
    for line in checks:
        print("PASS: " + line)
    for line in failures:
        print("FAIL: " + line)
    print("RESULT: " + ("PASS" if not failures else "FAIL"))
    return 0 if not failures else 1


if __name__ == "__main__":
    sys.exit(main())
