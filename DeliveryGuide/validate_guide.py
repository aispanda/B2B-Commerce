#!/usr/bin/env python3
"""Validate DeliveryGuide source CSVs and generated data. Stdlib only."""
import csv
import json
import re
import sys
from collections import Counter
from pathlib import Path

BASE = Path(__file__).resolve().parent
SRC = BASE / "data" / "source"
DATA_JSON = BASE / "data" / "delivery-guide-data.json"
TEMPLATE_MAP = SRC / "om-template-map.csv"
JOURNEYS = SRC / "journeys.csv"
JOURNEY_STEPS = SRC / "journey-steps.csv"

PATTERNS = {
    "stages": r"STG-[A-Z0-9]+",
    "personas": r"PER-[A-Z0-9]+",
    "capabilities": r"CAP-\d{3}",
    "stories": r"US-\d{3}",
    "acceptanceCriteria": r"US-\d{3}-AC-\d{2}",
    "screens": r"SCR-\d{3}",
    "dataEntities": r"(?:J\d{3}|EXT\d{2})",
    "decisions": r"DEC-\d{3}",
    "sources": r"SRC-\d{3}",
}
FILES = {
    "stages": "stages.csv",
    "personas": "personas.csv",
    "capabilities": "capabilities.csv",
    "stories": "stories.csv",
    "acceptanceCriteria": "acceptance-criteria.csv",
    "screens": "external-screens.csv",
    "dataEntities": "data-entities.csv",
    "decisions": "decisions.csv",
    "sources": "sources.csv",
}
VOCAB = {
    "route": {"OOTB", "Configurable", "License-gated", "Extension", "Constraint"},
    "disposition": {"In scope", "Deferred", "Out of scope", "Not applicable"},
    "evidenceStatus": {"Documented", "Candidate"},
    "verificationStatus": {"NOT RUN"},
    "acType": {"Positive", "Negative", "Permission", "Failure", "Boundary"},
    "applicability": {"Industry", "Segment", "Region", "Fictional example"},
    "requirementSourcePrefix": ("DEC-",),
    "sourceCategory": {"Salesforce B2B Commerce", "Salesforce Order Management", "Salesforce Agentforce", "Salesforce Data 360", "Salesforce Service", "Salesforce Manufacturing", "Salesforce GitHub", "Industry standard", "Regulatory", "BA/process practice", "Independent research", "Project reference"},
    "sourceUseFor": {"capability-catalog", "requirements", "solution-design", "data-model", "story-authoring", "acceptance-criteria", "verification", "process-modeling", "industry-context"},
    "authorityTier": {"primary-official", "official-github", "standards", "regulatory", "independent-research", "project-reference"},
    "sourceStatus": {"active", "reference", "deferred", "excluded"},
    "screenStatus": {"active", "draft", "retired"},
    "dataEntityRole": {"Main", "Supporting"},
    "dataEntityClassification": {"Standard / system", "Change event (not record)", "Custom / packaged", "External record"},
}
ALLOWED_URLS = (
    "https://developer.salesforce.com/",
    "https://help.salesforce.com/",
    "https://trailhead.salesforce.com/",
    "https://cloud.mail.salesforce.com/b2bcommercepocketguide",
    "https://github.com/trailheadapps/",
    "https://github.com/forcedotcom/",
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
PLACEHOLDER_RE = re.compile(r"\.\.\.|\bTBD\b|<[^>]+>", re.I)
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


def main():
    gaps_warn = "--gaps" in sys.argv[1:] and "warn" in sys.argv[1:]
    checks, failures, warnings = [], [], []

    def check(ok, msg):
        (checks if ok else failures).append(msg)

    tables = {k: read(v) for k, v in FILES.items()}
    ids = {k: {r["id"]: r for r in rows} for k, rows in tables.items()}

    # IDs and uniqueness
    for table, rows in tables.items():
        pat = PATTERNS[table]
        for row in rows:
            rid = row.get("id", "").strip()
            check(bool(re.fullmatch(pat, rid)), f"{table}: ID matches pattern: {rid or '<empty>'}")
        dupes = [k for k, c in Counter(r.get("id", "") for r in rows).items() if c > 1]
        check(not dupes, f"{table}: IDs unique" + (f" (dupes: {dupes})" if dupes else ""))

    # Link resolution and vocabularies
    for row in tables["stages"]:
        for pid in split_semicolon(row.get("primaryPersonaIds")):
            check(pid in ids["personas"], f"stages: {row['id']} persona resolves: {pid}")

    for row in tables["capabilities"]:
        cid = row["id"]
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
        check(row.get("status") == "DRAFT", f"{sid}: status is DRAFT")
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
        check(2 <= len(caps_by_story) <= 5, f"{sid}: has 2-5 acceptance criteria")
        types = {ac.get("type") for ac in caps_by_story}
        check("Positive" in types, f"{sid}: has at least one Positive AC")
        # Negative/Failure/Permission is expected where a cited source supports one; otherwise it is a named gap.

    for row in tables["acceptanceCriteria"]:
        aid = row["id"]
        check(row.get("storyId") in story_ids, f"{aid}: storyId resolves")
        check(aid.startswith((row.get("storyId") or "") + "-AC-"), f"{aid}: AC ID matches story prefix")
        check(row.get("type") in VOCAB["acType"], f"{aid}: AC type in vocabulary")
        expected_tag = "@" + (row.get("type") or "").lower()
        check(expected_tag in (row.get("tags") or "").split(), f"{aid}: tags match AC type")
        check("|" not in (row.get("when") or ""), f"{aid}: one When per AC")
        for field in ("given", "when", "then"):
            parts = (row.get(field) or "").split("|")
            check(len(parts) > 0 and all(p.strip() for p in parts), f"{aid}: {field} has no empty segments")
        check(bool((row.get("evidence") or "").strip()), f"{aid}: evidence non-empty")
        check(bool((row.get("scenario") or "").strip()), f"{aid}: scenario non-empty")
        story_row = ids["stories"].get(row.get("storyId"), {})
        ac_cap_text = ""
        for cid in split_semicolon(story_row.get("capabilityIds")):
            cap = ids["capabilities"].get(cid, {})
            ac_cap_text += " " + " ".join(cap.get(k, "") for k in ("name", "whatItDoes", "prerequisites", "limits"))
        ac_allowed_nums = number_set(ac_cap_text)
        for f in ("given", "when", "then", "evidence"):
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
                    check(False, f"{table}.{row.get('id')}.{col}: raw URL outside sources.csv")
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
        check(bool(jrows) and list(jrows[0].keys()) == ["id", "name", "personaId", "narrative", "storyIds"], "journeys: header matches expected columns")
        check(bool(srows) and list(srows[0].keys()) == ["journeyId", "stepNo", "stageId", "storyId", "acId", "personaId", "handoff"], "journey-steps: header matches expected columns")
        story_by_id = {s["id"]: s for s in tables["stories"]}
        ac_by_id = {a["id"]: a for a in tables["acceptanceCriteria"]}
        jids = set()
        for j in jrows:
            jid = (j.get("id") or "").strip()
            check(bool(re.fullmatch(r"JRN-\d{2}", jid)), f"journeys: id valid: {jid or '<empty>'}")
            check(jid not in jids, f"journeys: id unique: {jid}")
            jids.add(jid)
            check(bool((j.get("name") or "").strip()) and bool((j.get("narrative") or "").strip()), f"journeys: {jid} name and narrative present")
            check(j.get("personaId") in ids["personas"], f"journeys: {jid} personaId resolves")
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
            st = story_by_id.get(r.get("storyId"))
            check(st is not None, f"journey-steps: {key} storyId resolves")
            if st:
                check(st.get("stageId") == r.get("stageId"), f"journey-steps: {key} stageId matches story")
                check(st.get("personaId") == r.get("personaId"), f"journey-steps: {key} personaId matches story")
            check(bool((r.get("handoff") or "").strip()), f"journey-steps: {key} handoff present")
        in_journey = {r.get("storyId") for r in srows}
        for st in tables["stories"]:
            if st.get("status", "").lower() in ("deferred", "out of scope"):
                continue
            check(st["id"] in in_journey, f"journeys: {st['id']} is mapped to a journey step")
        print(f"Journeys: {len(jrows)} journeys, {len(srows)} steps, {len(in_journey)}/{len(tables['stories'])} stories in a journey")
    else:
        checks.append("journeys: SKIPPED (files absent)")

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
            check(meta_counts.get("acceptanceCriteria") == len(tables["acceptanceCriteria"]), "generated JSON AC count matches")
            check(meta_counts.get("screens") == len(tables["screens"]), "generated JSON screen count matches")
            check(meta_counts.get("dataEntities") == len(tables["dataEntities"]), "generated JSON data entity count matches")
            check(not (gaps and meta_counts.get("gapCount") == 0), "generated JSON gap count honest")
            print(f"Coverage: {covered}/{in_scope} in-scope capabilities covered; gaps={gaps}; stories={len(tables['stories'])}; ACs={len(tables['acceptanceCriteria'])}")
        except Exception as exc:
            check(False, f"generated JSON parses: {exc}")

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
