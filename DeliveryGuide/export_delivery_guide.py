#!/usr/bin/env python3
"""Export DeliveryGuide source CSV files to delivery-guide-data.json and .js. Stdlib only."""
import csv
import json
from pathlib import Path

BASE = Path(__file__).resolve().parent
SRC = BASE / "data" / "source"
OUT_JSON = BASE / "data" / "delivery-guide-data.json"
OUT_JS = BASE / "data" / "delivery-guide-data.js"

TABLE_FILES = {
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


def read_csv(name):
    path = SRC / name
    with path.open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def split_semicolon(value):
    return [x.strip() for x in (value or "").split(";") if x.strip()]


def split_pipe(value):
    return [x.strip() for x in (value or "").split("|") if x.strip()]


def main():
    data = {k: read_csv(v) for k, v in TABLE_FILES.items()}

    for r in data["stages"]:
        r["primaryPersonaIds"] = split_semicolon(r.get("primaryPersonaIds", ""))
    for r in data["capabilities"]:
        r["sourceIds"] = split_semicolon(r.get("sourceIds", ""))
        r["relatedObjects"] = split_semicolon(r.get("relatedObjects", ""))
    for r in data["stories"]:
        for field in ("capabilityIds", "screenIds"):
            r[field] = split_semicolon(r.get(field, ""))
    for r in data["acceptanceCriteria"]:
        r["sourceIds"] = split_semicolon(r.get("sourceIds", ""))
        r["tags"] = [t for t in (r.get("tags") or "").split() if t]
        id_tag = "@" + r["id"]
        if id_tag not in r["tags"]:
            r["tags"].insert(0, id_tag)
        for field in ("given", "when", "then"):
            r[field] = split_pipe(r.get(field, ""))
    for r in data["sources"]:
        r["useFor"] = split_semicolon(r.get("useFor", ""))
        r["topics"] = split_semicolon(r.get("topics", ""))
    for r in data["screens"]:
        for field in ("personaIds", "relatedCapabilityIds", "dataEntityIds", "sourceIds", "keyStates"):
            r[field] = split_semicolon(r.get(field, ""))
    for r in data["dataEntities"]:
        r["sourceIds"] = split_semicolon(r.get("sourceIds", ""))

    stages = {x["id"]: x for x in data["stages"]}
    personas = {x["id"]: x for x in data["personas"]}
    capabilities = {x["id"]: x for x in data["capabilities"]}
    stories = {x["id"]: x for x in data["stories"]}
    for story in data["stories"]:
        persona = personas.get(story.get("personaId"), {})
        fallback_name = persona.get("name", story.get("personaId", "user")).lower()
        fallback_as = ("an " if fallback_name[:1] in "aeiou" else "a ") + fallback_name
        story["userStory"] = "As " + (story.get("asA") or fallback_as) + ", I want " + story.get("iWant", "") + ", so that " + story.get("soThat", "").rstrip(".") + "."

    for story in data["stories"]:
        story["acceptanceCriteriaIds"] = [ac["id"] for ac in data["acceptanceCriteria"] if ac["storyId"] == story["id"]]
        docs = []
        for ac in data["acceptanceCriteria"]:
            if ac.get("storyId") != story["id"]:
                continue
            for sid in ac.get("sourceIds", []):
                if sid not in docs:
                    docs.append(sid)
        story["docRefs"] = docs
        entities = []
        for sid in story.get("screenIds", []):
            scr = next((x for x in data["screens"] if x["id"] == sid), {})
            for eid in scr.get("dataEntityIds", []):
                if eid not in entities:
                    entities.append(eid)
        story["dataEntityIds"] = entities
    for scr in data["screens"]:
        scr["storyIds"] = sorted([s["id"] for s in data["stories"] if scr["id"] in s.get("screenIds", [])])
    for ent in data["dataEntities"]:
        ent["screenIds"] = sorted([s["id"] for s in data["screens"] if ent["id"] in s.get("dataEntityIds", [])])
    for stage in data["stages"]:
        stage["capabilityIds"] = sorted([c["id"] for c in data["capabilities"] if c["primaryStageId"] == stage["id"]])
        stage["storyIds"] = sorted([s["id"] for s in data["stories"] if s["stageId"] == stage["id"]])
        stage["screenIds"] = sorted([s["id"] for s in data["screens"] if s["primaryStageId"] == stage["id"]])
        stage["dataEntityIds"] = sorted([e["id"] for e in data["dataEntities"] if e["primaryStageId"] == stage["id"]])
    for cap in data["capabilities"]:
        cap["storyIds"] = sorted([s["id"] for s in data["stories"] if cap["id"] in s["capabilityIds"]])
        cap["screenIds"] = sorted([s["id"] for s in data["screens"] if cap["id"] in s["relatedCapabilityIds"]])

    coverage = []
    for cap in sorted(data["capabilities"], key=lambda x: x["id"]):
        gaps = []
        if cap.get("disposition") == "In scope" and len(cap.get("storyIds", [])) == 0:
            gaps.append("In-scope capability has no story")
        if cap.get("disposition") != "In scope" and not (cap.get("reason") or cap.get("decisionId")):
            gaps.append("Non-in-scope capability has no reason or decision")
        coverage.append({
            "capabilityId": cap["id"],
            "name": cap.get("name", ""),
            "disposition": cap.get("disposition", ""),
            "reason": cap.get("reason", ""),
            "decisionId": cap.get("decisionId", ""),
            "storyIds": cap.get("storyIds", []),
            "gapFlag": bool(gaps),
            "gapReasons": gaps,
        })

    in_scope = [c for c in data["capabilities"] if c.get("disposition") == "In scope"]
    covered = [c for c in in_scope if c.get("storyIds")]
    gaps = [c for c in coverage if c["gapFlag"]]
    source_files = {}
    for name in sorted(TABLE_FILES.values()):
        source_files[name] = (SRC / name).read_text(encoding="utf-8")
    template_map = SRC / "om-template-map.csv"
    if template_map.is_file():
        source_files[template_map.name] = template_map.read_text(encoding="utf-8")
    journeys, journey_steps = [], []
    if (SRC / "journeys.csv").is_file() and (SRC / "journey-steps.csv").is_file():
        journeys = read_csv("journeys.csv")
        journey_steps = read_csv("journey-steps.csv")
        for name in ("journeys.csv", "journey-steps.csv"):
            source_files[name] = (SRC / name).read_text(encoding="utf-8")

    payload = {
        "meta": {
            "title": "ABC Med B2B Commerce Delivery Guide",
            "version": "0.1",
            "snapshotDate": "2026-12-27",
            "company": "ABC Med — fictional illustrative example",
            "release": "unverified",
            "counts": {
                "stages": len(data["stages"]),
                "personas": len(data["personas"]),
                "capabilities": len(data["capabilities"]),
                "stories": len(data["stories"]),
                "acceptanceCriteria": len(data["acceptanceCriteria"]),
                "screens": len(data["screens"]),
                "dataEntities": len(data["dataEntities"]),
                "decisions": len(data["decisions"]),
                "sources": len(data["sources"]),
                "inScopeCapabilities": len(in_scope),
                "coveredCapabilities": len(covered),
                "gapCount": len(gaps),
            },
        },
        **data,
        "coverage": coverage,
        "journeys": journeys,
        "journeySteps": journey_steps,
        "sourceFiles": source_files,
    }

    OUT_JSON.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    OUT_JS.write_text("window.DELIVERY_GUIDE_DATA = " + json.dumps(payload, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8")
    print(f"Wrote {OUT_JSON.name} and {OUT_JS.name}")
    print(json.dumps(payload["meta"]["counts"], ensure_ascii=False))


if __name__ == "__main__":
    main()
