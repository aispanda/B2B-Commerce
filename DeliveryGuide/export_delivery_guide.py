#!/usr/bin/env python3
"""Export DeliveryGuide source CSV files to delivery-guide-data.json and .js. Stdlib only."""
import csv
import html
import json
import re
from pathlib import Path

BASE = Path(__file__).resolve().parent
SRC = BASE / "data" / "source"
OUT_JSON = BASE / "data" / "delivery-guide-data.json"
OUT_JS = BASE / "data" / "delivery-guide-data.js"
OUT_MD = BASE / "delivery-guide.md"
OUT_LLMS = BASE / "llms.txt"
TOKENS_JSON = BASE / "design" / "tokens.json"
TOKENS_CSS = BASE / "design" / "tokens.css"
INDEX_HTML = BASE / "index.html"

TABLE_FILES = {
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


def read_csv(name):
    path = SRC / name
    with path.open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def split_semicolon(value):
    return [x.strip() for x in (value or "").split(";") if x.strip()]


def split_pipe(value):
    return [x.strip() for x in (value or "").split("|") if x.strip()]


def read_ui_copy():
    path = SRC / "ui-copy.csv"
    with path.open(encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    if not rows or list(rows[0].keys()) != ["key", "text", "notes"]:
        raise ValueError("header must be key,text,notes")
    ui, seen = {}, set()
    for row in rows:
        key = (row.get("key") or "").strip()
        text = (row.get("text") or "").strip()
        if not key:
            raise ValueError("empty key")
        if key in seen:
            raise ValueError(f"duplicate key {key}")
        if not text:
            raise ValueError(f"empty text for {key}")
        seen.add(key)
        ui[key] = text
    return ui


def build_tokens_css(tokens):
    lines = []

    def walk(prefix, node):
        for key, value in node.items():
            if key.startswith("$"):
                continue
            if isinstance(value, dict) and "$value" in value:
                name = "--" + "-".join(prefix + [key])
                lines.append(f"  {name}: {value['$value']};")
            elif isinstance(value, dict):
                walk(prefix + [key], value)

    walk([], tokens)
    body = "\n".join(sorted(lines))
    return "/* Generated from design/tokens.json by export_delivery_guide.py. Do not edit. */\n:root {\n" + body + "\n}\n"


def write_noscript(ui):
    text = INDEX_HTML.read_text(encoding="utf-8")
    pattern = re.compile(r"(<!-- ui:noscript:start -->).*?(<!-- ui:noscript:end -->)", re.S)
    if not pattern.search(text):
        raise ValueError("index.html is missing ui:noscript markers")
    replacement = r"\1" + html.escape(ui.get("site.noscript", "")) + r"\2"
    INDEX_HTML.write_text(pattern.sub(replacement, text, count=1), encoding="utf-8")


def build_markdown(payload):
    meta = payload["meta"]
    c = meta["counts"]
    stages = {s["id"]: s for s in payload["stages"]}
    stories = {s["id"]: s for s in payload["stories"]}
    personas = {p["id"]: p for p in payload["personas"]}
    capabilities = {p["id"]: p for p in payload["capabilities"]}
    acs = payload["acceptanceCriteria"]
    acs_by_story = {}
    for ac in acs:
        acs_by_story.setdefault(ac["storyId"], []).append(ac)

    def gherkin_for_ac(ac):
        tags = " ".join(["@" + ac["id"]] + [x for x in (ac.get("tags") or []) if x != "@" + ac["id"]])
        persona_name = (personas.get(ac.get("personaId")) or {}).get("name") or ac.get("personaId", "")
        lines = [tags, "As a " + persona_name, "Scenario: " + ac["scenario"]]
        for prefix, key in (("  Given ", "given"), ("  When ", "when"), ("  Then ", "then")):
            for i, item in enumerate(ac[key]):
                lines.append((prefix if i == 0 else "  And ") + item)
        lines.append("  # " + payload["ui"]["ac.expectedResult"] + " " + ac["expectedResult"] + "  " + payload["ui"]["ac.verification"] + " " + ac["verificationStatus"])
        return "\n".join(lines)

    def story_markdown(story):
        persona = personas.get(story["personaId"])
        caps = "; ".join(cid + " — " + (capabilities[cid]["name"] if cid in capabilities else "") for cid in story["capabilityIds"])
        lines = [
            "# " + story["id"] + " — " + story["title"],
            "",
            "- Stage: " + (stages[story["stageId"]]["name"] if story["stageId"] in stages else story["stageId"]),
            "- Capabilities: " + caps,
            "- Screens: " + ("; ".join(story.get("screenIds") or []) or "—"),
            "- Persona: " + (persona["name"] if persona else story["personaId"]),
            "- Route: " + story["route"],
            "- Requirement source: " + story["requirementSource"],
            "- Applicability: " + story["applicability"],
            "- Evidence status: " + story["evidenceStatus"] + " · Verification: " + story["verificationStatus"],
            "- Status: " + story["status"],
            "- Status reason: " + (story.get("statusReason") or "—"),
            "",
            "## User story",
            story["userStory"],
            "",
            "## Scope",
            story["scope"],
            "",
            "## Out of scope",
            story["outOfScope"],
            "",
            "## Acceptance criteria",
            ""
        ]
        for ac in acs_by_story.get(story["id"], []):
            lines.append("### " + ac["id"] + " — " + ac["type"] + " — " + ac["scenario"])
            lines.append("```gherkin")
            lines.append(gherkin_for_ac(ac))
            lines.append("```")
            lines.append("")
        return "\n".join(lines)

    lines = [
        "# " + meta["title"],
        "",
        "- Version: " + meta["version"] + " · Snapshot: " + meta["snapshotDate"],
        "- " + meta["company"] + " · Release: " + meta["release"],
        "- Counts: " + f"{c['stages']} stages, {c['capabilities']} capabilities, {c.get('enablers', 0)} enablers, {c['stories']} stories, {c['acceptanceCriteria']} acceptance criteria, {c['sources']} sources, {c.get('kpis', 0)} KPIs, {c.get('dashboards', 0)} dashboards",
        "- Fictional illustrative example — synthetic data; not a real company, not approved requirements, not org-verified.",
        "",
        "## Stages",
        ""
    ]
    for stage in payload["stages"]:
        lines.append("### " + stage["id"] + " — " + stage["name"])
        lines.append(stage["narrative"])
        lines.append("")
    lines.append("## Journeys")
    lines.append("")
    for journey in payload.get("journeys", []):
        lines.append("### " + journey["id"] + " — " + journey["name"])
        lines.append(journey["narrative"])
        for label, key in (
            ("Type", "journeyType"),
            ("Trigger", "trigger"),
            ("Prediction source", "predictionSource"),
            ("Threshold owner", "thresholdOwner"),
            ("Human check", "humanCheck"),
            ("Fallback", "fallback"),
            ("Feedback measure", "feedbackMeasure"),
        ):
            value = (journey.get(key) or "").strip()
            if value:
                lines.append("- " + label + ": " + value)
        if journey.get("demoScenario"):
            lines.append("- Demo scenario: " + journey["demoScenario"])
        lines.append("")
        steps = sorted([s for s in payload.get("journeySteps", []) if s["journeyId"] == journey["id"]], key=lambda x: int(x["stepNo"]))
        for step in steps:
            stage_name = stages[step["stageId"]]["name"] if step["stageId"] in stages else step["stageId"]
            story_title = stories[step["storyId"]]["title"] if step["storyId"] in stories else step["storyId"]
            persona_name = personas[step["personaId"]]["name"] if step["personaId"] in personas else step["personaId"]
            lines.append("- Step " + str(step["stepNo"]) + ": " + stage_name + " · " + story_title + " (" + step["storyId"] + ") · " + step["acId"] + " · Actor " + persona_name + " · Handoff " + step["handoff"])
        lines.append("")
    lines.append("## KPIs")
    lines.append("")
    kpis_by_dashboard = {}
    for kpi in payload.get("kpis", []):
        kpis_by_dashboard.setdefault(kpi.get("dashboardId", ""), []).append(kpi)
    for dash in payload.get("dashboards", []):
        lines.append("### " + dash["id"] + " — " + dash["name"])
        lines.append("- Audience: " + dash.get("audience", "") + " · Reports: " + dash.get("reports", ""))
        lines.append(dash.get("purpose", ""))
        for kpi in kpis_by_dashboard.get(dash["id"], []):
            lines.append("- " + kpi["id"] + " — " + kpi["name"] + " · Success factor: " + kpi.get("successFactor", "") + " · Stages: " + ", ".join(kpi.get("stageIds", [])) + " · Baseline: " + kpi.get("baseline", "") + " · Target: " + kpi.get("target", ""))
            lines.append("  - Formula: " + kpi.get("formula", ""))
            lines.append("  - Guardrail: " + kpi.get("guardrail", ""))
        lines.append("")
    lines.append("## Capabilities")
    lines.append("")
    for cap in payload["capabilities"]:
        lines.append("### " + cap["id"] + " — " + cap["name"])
        lines.append("- Stage: " + cap["primaryStageId"] + " · Route: " + cap["route"] + " · Disposition: " + cap["disposition"])
        lines.append("- " + cap["whatItDoes"])
        lines.append("- Prerequisites: " + cap["prerequisites"])
        lines.append("- Limits: " + cap["limits"])
        lines.append("")
    lines.append("## Enablers")
    lines.append("")
    for enabler in payload.get("enablers", []):
        lines.append("### " + enabler["id"] + " — " + enabler["name"])
        lines.append("- Type: " + enabler["type"] + " · Enables: " + ", ".join(enabler.get("enablesCapIds", [])) + " · Status: " + enabler.get("status", ""))
        lines.append("- Mechanism: " + enabler.get("mechanism", ""))
        lines.append("- Limits: " + enabler.get("limits", ""))
        lines.append("")
    lines.append("## Stories")
    lines.append("")
    for story in payload["stories"]:
        lines.append(story_markdown(story))
        lines.append("")
        lines.append("---")
        lines.append("")
    lines.append("## Sources")
    lines.append("")
    for s in payload["sources"]:
        lines.append("- " + s["id"] + " — " + s["title"] + " — " + s["url"] + " (last checked " + s["lastChecked"] + ")")
    lines.append("")
    lines.append("## Decisions")
    lines.append("")
    for d in payload["decisions"]:
        lines.append("- " + d["id"] + " — " + d["statement"])
    return "\n".join(lines)


def build_llms(payload):
    ui = payload["ui"]
    base = ui["site.baseUrl"]
    gh = ui["site.githubBase"]
    tree = ui["site.githubTreeBase"]
    lines = [
        "# " + payload["meta"]["title"],
        "> " + ui["llms.summary"],
        "",
        "## " + ui["llms.section.data"],
        "- [" + ui["useAi.json"] + "](" + base + "data/delivery-guide-data.json): " + ui["llms.desc.json"],
        "- [" + ui["useAi.markdown"] + "](" + base + "delivery-guide.md): " + ui["llms.desc.markdown"],
        "- [" + ui["llms.schema"] + "](" + base + "data/SCHEMA.md): " + ui["llms.desc.schema"],
        "",
        "## " + ui["useAi.sourceCsv"]
    ]
    for name in payload["meta"].get("sourceFileNames", []):
        lines.append("- [" + name + "](" + base + "data/source/" + name + ")")
    lines += [
        "",
        "## " + ui["llms.section.build"],
        "- [" + ui["llms.buildReadme"] + "](" + gh + "build-spec/README.md)",
        "- [" + ui["useAi.buildSpecs"] + "](" + tree + "build-spec/build-specs/)",
        "- [" + ui["useAi.e2eScripts"] + "](" + tree + "build-spec/e2e/)"
    ]
    return "\n".join(lines) + "\n"


def main():
    try:
        ui = read_ui_copy()
    except ValueError as exc:
        raise SystemExit(f"ERROR: ui-copy.csv: {exc}")
    data = {k: read_csv(v) for k, v in TABLE_FILES.items()}

    for r in data["stages"]:
        r["primaryPersonaIds"] = split_semicolon(r.get("primaryPersonaIds", ""))
    for r in data["capabilities"]:
        r["sourceIds"] = split_semicolon(r.get("sourceIds", ""))
        r["relatedObjects"] = split_semicolon(r.get("relatedObjects", ""))
    for r in data["enablers"]:
        r["enablesCapIds"] = split_semicolon(r.get("enablesCapIds", ""))
        r["sourceIds"] = split_semicolon(r.get("sourceIds", ""))
    for r in data["stories"]:
        for field in ("capabilityIds", "screenIds"):
            r[field] = split_semicolon(r.get(field, ""))
        r["status"] = (r.get("status") or "").strip()
        r["statusReason"] = (r.get("statusReason") or "").strip()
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
    for r in data["kpis"]:
        r["stageIds"] = split_semicolon(r.get("stageIds", ""))
        r["sourceIds"] = split_semicolon(r.get("sourceIds", ""))
    for r in data["dashboards"]:
        r["kpiIds"] = split_semicolon(r.get("kpiIds", ""))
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
        cap["enablerIds"] = sorted([e["id"] for e in data["enablers"] if cap["id"] in e.get("enablesCapIds", [])])

    # Optional screen registers: components, data points and states.
    register_files = ("components.csv", "data-points.csv", "screen-states.csv")
    component_rows = read_csv("components.csv") if (SRC / "components.csv").is_file() else []
    data_point_rows = read_csv("data-points.csv") if (SRC / "data-points.csv").is_file() else []
    screen_state_rows = read_csv("screen-states.csv") if (SRC / "screen-states.csv").is_file() else []
    for row in component_rows:
        for field in ("parentIds", "sourceIds"):
            row[field] = split_semicolon(row.get(field, ""))
    for row in data_point_rows:
        for field in ("shownInStateIds", "componentIds", "acIds"):
            row[field] = split_semicolon(row.get(field, ""))
    for row in screen_state_rows:
        for field in ("disabledComponentIds", "acIds"):
            row[field] = split_semicolon(row.get(field, ""))
    data["components"] = component_rows
    data["dataPoints"] = data_point_rows
    data["screenStates"] = screen_state_rows
    if any((SRC / name).is_file() for name in register_files):
        comp_by_id = {c["id"]: c for c in component_rows}
        screen_ids = {s["id"] for s in data["screens"]}
        reach = {cid: set() for cid in comp_by_id}
        changed = True
        while changed:
            changed = False
            for cid in sorted(comp_by_id):
                found = set(reach[cid])
                for parent in comp_by_id[cid].get("parentIds", []):
                    if parent in screen_ids:
                        found.add(parent)
                    elif parent in comp_by_id:
                        found |= reach.get(parent, set())
                if found != reach[cid]:
                    reach[cid] = found
                    changed = True
        children: dict[str, list[str]] = {}
        screen_roots: dict[str, list[str]] = {}
        for comp in component_rows:
            for parent in comp.get("parentIds", []):
                if parent in comp_by_id:
                    children.setdefault(parent, []).append(comp["id"])
                elif parent in screen_ids:
                    screen_roots.setdefault(parent, []).append(comp["id"])

        def component_tree_node(cid: str, trail: tuple[str, ...]) -> dict:
            node = {k: v for k, v in comp_by_id[cid].items() if k != "children"}
            node["children"] = [
                component_tree_node(child, trail + (cid,))
                for child in sorted(set(children.get(cid, [])))
                if child not in trail and child in comp_by_id
            ]
            return node

        for scr in data["screens"]:
            sid = scr["id"]
            tree = [component_tree_node(cid, ()) for cid in sorted(set(screen_roots.get(sid, [])))]
            reaching = {cid for cid, screens in reach.items() if sid in screens}
            dps = [dp for dp in data_point_rows if any(cid in reaching for cid in dp.get("componentIds", []))]
            states = [st for st in screen_state_rows if st.get("screenId") == sid]
            if tree or dps or states:
                ac_refs: list[str] = []
                for dp in dps:
                    for aid in dp.get("acIds", []):
                        if aid not in ac_refs:
                            ac_refs.append(aid)
                for st in states:
                    for aid in st.get("acIds", []):
                        if aid not in ac_refs:
                            ac_refs.append(aid)
                scr["hasScreenSpec"] = True
                scr["componentTree"] = tree
                scr["dataPoints"] = dps
                scr["states"] = states
                scr["screenAcIds"] = sorted(ac_refs, key=lambda aid: (aid.split("-", 2)[0], int(aid.rsplit("-", 1)[-1]) if aid.rsplit("-", 1)[-1].isdigit() else 0, aid))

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
    source_file_names = sorted(p.name for p in SRC.glob("*.csv"))
    journeys, journey_steps = [], []
    if (SRC / "journeys.csv").is_file() and (SRC / "journey-steps.csv").is_file():
        journeys = read_csv("journeys.csv")
        journey_steps = read_csv("journey-steps.csv")
        for step in journey_steps:
            step["stepNo"] = int(step["stepNo"])
        journey_steps.sort(key=lambda s: (s["journeyId"], int(s["stepNo"])))
        for journey in journeys:
            jid = journey["id"]
            journey["storyIds"] = split_semicolon(journey.get("storyIds", ""))
            steps = [s for s in journey_steps if s["journeyId"] == jid]
            journey["stepCount"] = len(steps)
            stage_ids = []
            for step in steps:
                if step["stageId"] not in stage_ids:
                    stage_ids.append(step["stageId"])
            journey["stageIds"] = stage_ids

    dashboards_by_id = {x["id"]: x for x in data["dashboards"]}
    for kpi in data["kpis"]:
        kpi["dashboardName"] = dashboards_by_id.get(kpi.get("dashboardId", ""), {}).get("name", "")
        kpi["journeyIds"] = sorted([j["id"] for j in journeys if any(stage in j.get("stageIds", []) for stage in kpi.get("stageIds", []))])
        kpi["storyIds"] = sorted([s["id"] for s in data["stories"] if s.get("stageId") in kpi.get("stageIds", [])])
        kpi["capabilityIds"] = sorted([c["id"] for c in data["capabilities"] if c.get("primaryStageId") in kpi.get("stageIds", [])])
    for dash in data["dashboards"]:
        dash["kpiIds"] = [k["id"] for k in data["kpis"] if k.get("dashboardId") == dash["id"]]

    build_dir = BASE / "build-spec"
    build_specs = sorted((build_dir / "build-specs").glob("*.yaml"))
    e2e_scripts = sorted((build_dir / "e2e").glob("JRN-*.yaml"))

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
                "enablers": len(data["enablers"]),
                "stories": len(data["stories"]),
                "acceptanceCriteria": len(data["acceptanceCriteria"]),
                "screens": len(data["screens"]),
                "screenStates": len(screen_state_rows),
                "components": len(component_rows),
                "dataPoints": len(data_point_rows),
                "dataEntities": len(data["dataEntities"]),
                "decisions": len(data["decisions"]),
                "sources": len(data["sources"]),
                "inScopeCapabilities": len(in_scope),
                "coveredCapabilities": len(covered),
                "gapCount": len(gaps),
                "journeys": len(journeys),
                "journeySteps": len(journey_steps),
                "kpis": len(data["kpis"]),
                "dashboards": len(data["dashboards"]),
                "buildSpecs": len(build_specs),
                "e2eScripts": len(e2e_scripts),
            },
            "sourceFileNames": source_file_names,
        },
        **data,
        "coverage": coverage,
        "journeys": journeys,
        "journeySteps": journey_steps,
        "ui": ui,
    }

    OUT_JSON.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    OUT_JS.write_text("window.DELIVERY_GUIDE_DATA = " + json.dumps(payload, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8")
    if TOKENS_JSON.is_file():
        tokens = json.loads(TOKENS_JSON.read_text(encoding="utf-8"))
        TOKENS_CSS.write_text(build_tokens_css(tokens), encoding="utf-8")
    OUT_MD.write_text(build_markdown(payload), encoding="utf-8")
    OUT_LLMS.write_text(build_llms(payload), encoding="utf-8")
    write_noscript(ui)
    print(f"Wrote {OUT_JSON.name}, {OUT_JS.name}, {TOKENS_CSS.name}, {OUT_MD.name} and {OUT_LLMS.name}")
    print(json.dumps(payload["meta"]["counts"], ensure_ascii=False))


if __name__ == "__main__":
    main()
