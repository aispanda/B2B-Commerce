#!/usr/bin/env python3
"""Check screen registers (components, data points, states) in CSV form. Stdlib only.

Usage: python3 check_screens.py --root <guide dir> --mode draft|publish

Registers live in data/source (or at the root for the small examples):
components.csv, data-points.csv, screen-states.csv. Supporting tables are
external-screens.csv, acceptance-criteria.csv, stories.csv, ui-copy.csv and docsources.csv.
One line is printed per problem: file: id: property: expected fix.
Exit 1 on any error.
"""
from __future__ import annotations

import argparse
import csv
import re
import sys
from pathlib import Path

KINDS = {"text", "number", "currency", "date", "image", "link", "placeholder", "accessibilityLabel", "message"}
SOURCE_SYSTEMS = {"salesforce", "erp", "pim", "cms", "integration", "computed", "ui-copy"}
EXTERNAL_SYSTEMS = {"salesforce", "erp", "pim", "cms", "integration"}
DISPOSITIONS = {"standard", "configure", "custom", "gap"}
API_STATUSES = {"verified", "proposed"}
COMPONENT_HEADER = ["id", "name", "parentIds", "lwrComponent", "lwrSetting", "disposition", "sourceIds", "notes"]
DATA_POINT_HEADER = ["id", "name", "kind", "sourceSystem", "sourceObject", "sourceField", "apiStatus", "apiSourceId", "copyKey", "helpTextKey", "shownInStateIds", "componentIds", "acIds", "notes"]
STATE_HEADER = ["screenId", "stateId", "trigger", "disabledComponentIds", "messageKey", "nextAction", "acIds"]


class Issues:
    def __init__(self) -> None:
        self.rows: list[tuple[str, str, str, str]] = []
        self._seen: set[tuple[str, str, str, str]] = set()

    def add(self, file: str, ident: str, prop: str, fix: str) -> None:
        key = (file, ident, prop, fix)
        if key not in self._seen:
            self._seen.add(key)
            self.rows.append(key)

    def emit(self) -> int:
        for file, ident, prop, detail in self.rows:
            code, fix = classify_screen_finding(prop, detail)
            message = detail.split("; ", 1)[0].strip()
            print(f"ERROR {code} {file}:{ident}: {message} | fix: {fix}")
        return 1 if self.rows else 0


def classify_screen_finding(prop: str, detail: str) -> tuple[str, str]:
    low = detail.lower()
    checks = [
        ("missing component id", "missing_component_id", "Add a CMP id to the component row."),
        ("duplicate component id", "duplicate_component_id", "Make component ids unique."),
        ("must be standard, configure, custom or gap", "invalid_disposition", "Use standard, configure, custom or gap."),
        ("unknown source", "unknown_source", "Add the source to docsources.csv or fix the reference."),
        ("missing component name", "missing_component_name", "Add a reusable part name."),
        ("unknown parent", "unknown_parent", "Use a component id or a screen id from external-screens.csv."),
        ("parent cycle", "parent_cycle", "Break the parent loop so the component chain reaches a screen."),
        ("parent chain reaches no screen", "no_screen_parent", "Add a parent SCR id from external-screens.csv."),
        ("screenid and stateid are required", "missing_state_id", "Provide both screenId and stateId."),
        ("duplicate screen state row", "duplicate_state", "Keep one screen-states row per screen and state."),
        ("screen not found in external-screens.csv", "unknown_screen", "Add the screen row or fix the screen id."),
        ("unknown component", "unknown_component", "Use a component id from components.csv."),
        ("missing message key", "missing_message_key", "Use a ui-copy message row copyKey."),
        ("missing copy key", "missing_copy_key", "Add the key to ui-copy.csv or fix the reference."),
        ("unknown acceptance criterion", "unknown_ac", "Add the AC to acceptance-criteria.csv or fix the reference."),
        ("filler trigger", "state_filler_trigger", "Describe the event that causes this state."),
        ("filler next action", "state_filler_next_action", "Describe the buyer's next step."),
        ("named gap marker", "state_gap_text", "Record a named gap by leaving acIds empty; keep nextAction to the buyer's next step only."),
        ("does not list a screen reached by componentids", "ac_screen_mismatch", "Link the AC to the screen reached by the component."),
        ("does not list", "ac_screen_mismatch", "Link the story to the screen or fix the reference."),
        ("missing data point id", "missing_data_point_id", "Add a DP id to the data point row."),
        ("duplicate data point id", "duplicate_data_point_id", "Make data point ids unique."),
        ("duplicate of", "duplicate_data_point", "Keep one row for this source field or copyKey."),
        ("kind must be one of", "invalid_kind", "Use a listed data point kind."),
        ("sourcesystem must be", "invalid_source_system", "Use a listed sourceSystem."),
        ("rows need sourceobject", "missing_source_object", "Add a sourceObject for this source system."),
        ("rows need sourcefield", "missing_source_field", "Add a sourceField for this source system."),
        ("apistatus must be verified or proposed", "invalid_api_status", "Set apiStatus to verified or proposed."),
        ("verified api needs an apisourceid", "verified_without_source", "Add the apiSourceId of the object reference page."),
        ("custom __c api names must be proposed", "custom_name_not_proposed", "Set apiStatus to proposed for custom __c names."),
        ("computed rows need notes", "computed_note_missing", "Add notes naming who computes the value."),
        ("ui-copy rows need a copykey", "missing_copy_key", "Add a copyKey for the ui-copy row."),
        ("ui-copy rows have no sourceobject", "ui_copy_has_source", "Leave sourceObject and sourceField blank for ui-copy rows."),
        ("message rows must use sourcesystem ui-copy", "message_source_not_ui_copy", "Use sourceSystem ui-copy for message rows."),
        ("message rows need a copykey", "missing_copy_key", "Add a copyKey for the message row."),
        ("message rows need at least one showninstateids", "message_state_missing", "Add at least one shownInStateIds value."),
        ("helptextkey must be a ui-copy key", "invalid_help_text_key", "Use a ui-copy key for helpTextKey."),
        ("missing componentids", "missing_components", "Link the data point to at least one component."),
        ("missing acids", "missing_acs", "Link the data point to at least one acceptance criterion."),
        ("unknown state", "unknown_state", "Add a screen-states row or fix the reference."),
        ("no message data point uses copykey", "message_row_missing", "Add a kind message data point with the matching copyKey."),
        ("message row does not reach screen", "message_screen_mismatch", "Fix componentIds so the message reaches the screen."),
        ("must include state", "message_state_mismatch", "Include the state in the message shownInStateIds."),
        ("missing screen state", "missing_screen_state", "Add a row for the keyState listed in external-screens.csv."),
    ]
    for needle, code, fix in checks:
        if needle in low:
            return code, fix
    return "invalid_screen_register", "Correct the reported screen register value."


def read_csv(path: Path) -> list[dict[str, str]]:
    if not path.is_file():
        return []
    with path.open(encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle))


def split_semicolon(value: object) -> list[str]:
    return [part.strip() for part in str(value or "").split(";") if part.strip()]


def relative_path(path: Path, root: Path) -> str:
    try:
        return path.relative_to(root).as_posix()
    except ValueError:
        return path.name


def main() -> int:
    parser = argparse.ArgumentParser(description="Check screen registers and mappings.")
    parser.add_argument("--root", required=True, help="guide directory")
    parser.add_argument("--mode", choices=("draft", "publish"), default="draft")
    args = parser.parse_args()

    root = Path(args.root).resolve()
    if not root.is_dir():
        print(f"{root}: root: directory not found; pass a valid guide directory")
        return 1
    data_dir = root / "data" / "source"
    csv_dir = data_dir if data_dir.is_dir() else root
    files = {
        "components": csv_dir / "components.csv",
        "data-points": csv_dir / "data-points.csv",
        "screen-states": csv_dir / "screen-states.csv",
    }
    if not any(path.is_file() for path in files.values()):
        return 0
    rel = {key: relative_path(path, root) for key, path in files.items()}

    external_rows = read_csv(csv_dir / "external-screens.csv")
    external = {str(row.get("id") or "").strip(): row for row in external_rows if row.get("id")}
    ac_rows = read_csv(csv_dir / "acceptance-criteria.csv")
    acs = {str(row.get("id") or "").strip(): row for row in ac_rows if row.get("id")}
    story_rows = read_csv(csv_dir / "stories.csv")
    story_screens = {
        str(row.get("id") or "").strip(): set(split_semicolon(row.get("screenIds")))
        for row in story_rows if row.get("id")
    }
    ui_keys = {str(row.get("key") or "").strip() for row in read_csv(csv_dir / "ui-copy.csv") if row.get("key")}
    source_ids = {str(row.get("id") or "").strip() for row in read_csv(csv_dir / "docsources.csv") if row.get("id")}

    component_rows = read_csv(files["components"])
    dp_rows = read_csv(files["data-points"])
    state_rows = read_csv(files["screen-states"])
    issues = Issues()

    # Components: unique ids, references, parent chains and cycles.
    components: dict[str, dict[str, str]] = {}
    for row in component_rows:
        cid = str(row.get("id") or "").strip()
        if not cid:
            issues.add(rel["components"], "?", "id", "missing component id; add a CMP id")
            continue
        if cid in components:
            issues.add(rel["components"], cid, "id", "duplicate component id; make component ids unique")
            continue
        components[cid] = row
        disposition = str(row.get("disposition") or "").strip()
        if disposition not in DISPOSITIONS:
            issues.add(rel["components"], cid, "disposition", "must be standard, configure, custom or gap")
        for source_id in split_semicolon(row.get("sourceIds")):
            if source_id not in source_ids:
                issues.add(rel["components"], cid, "sourceIds", f"unknown source {source_id}; add it to docsources.csv or fix the reference")
        if not str(row.get("name") or "").strip():
            issues.add(rel["components"], cid, "name", "missing component name; add a reusable part name")

    def parent_ids(cid: str) -> list[str]:
        return split_semicolon(components[cid].get("parentIds"))

    for cid in sorted(components):
        for parent in parent_ids(cid):
            if parent not in components and parent not in external:
                issues.add(rel["components"], cid, "parentIds", f"unknown parent {parent}; use a component id or a screen id from external-screens.csv")

    # Find parent cycles deterministically.
    cycles: set[tuple[str, ...]] = set()
    visited: set[str] = set()
    stack: list[str] = []
    on_stack: set[str] = set()

    def find_cycles(node: str) -> None:
        on_stack.add(node)
        stack.append(node)
        for parent in sorted(parent_ids(node)):
            if parent not in components:
                continue
            if parent in on_stack:
                first = stack.index(parent)
                nodes = stack[first:]
                rotation = min(range(len(nodes)), key=lambda i: nodes[i:] + nodes[:i])
                ordered = nodes[rotation:] + nodes[:rotation]
                cycles.add(tuple(ordered + [ordered[0]]))
            elif parent not in visited:
                find_cycles(parent)
        stack.pop()
        on_stack.remove(node)
        visited.add(node)

    for cid in sorted(components):
        if cid not in visited:
            find_cycles(cid)
    for cycle in sorted(cycles):
        path = " -> ".join(cycle)
        issues.add(rel["components"], cycle[0], "parentIds", f"parent cycle {path}; break the cycle")

    reach_map: dict[str, set[str]] = {cid: set() for cid in components}
    changed = True
    while changed:
        changed = False
        for cid in sorted(components):
            found: set[str] = set()
            for parent in parent_ids(cid):
                if parent in external:
                    found.add(parent)
                elif parent in components:
                    found |= reach_map.get(parent, set())
            if not found <= reach_map[cid]:
                reach_map[cid] |= found
                changed = True

    def reached_screens(cid: str) -> set[str]:
        return reach_map.get(cid, set())

    for cid in sorted(components):
        if not reached_screens(cid):
            issues.add(rel["components"], cid, "parentIds", "parent chain reaches no screen; add a parent SCR id from external-screens.csv")

    # Screen states: unique screen/state, message and AC links, state coverage.
    states_by_screen: dict[str, dict[str, dict[str, str]]] = {}
    seen_state_keys: set[tuple[str, str]] = set()
    for row in state_rows:
        screen_id = str(row.get("screenId") or "").strip()
        state_id = str(row.get("stateId") or "").strip()
        label = f"{screen_id}/{state_id}" if screen_id or state_id else "?"
        if not screen_id or not state_id:
            issues.add(rel["screen-states"], label, "screenId", "screenId and stateId are required")
            continue
        if (screen_id, state_id) in seen_state_keys:
            issues.add(rel["screen-states"], label, "stateId", "duplicate screen state row; keep one row per screen and state")
        seen_state_keys.add((screen_id, state_id))
        states_by_screen.setdefault(screen_id, {})[state_id] = row
        if screen_id not in external:
            issues.add(rel["screen-states"], label, "screenId", "screen not found in external-screens.csv; add the screen row or fix the id")
        for component_id in split_semicolon(row.get("disabledComponentIds")):
            if component_id not in components:
                issues.add(rel["screen-states"], label, "disabledComponentIds", f"unknown component {component_id}; use a component id from components.csv")
        message_key = str(row.get("messageKey") or "").strip()
        if not message_key:
            issues.add(rel["screen-states"], label, "messageKey", "missing message key; use a ui-copy message row copyKey")
        elif message_key not in ui_keys:
            issues.add(rel["screen-states"], label, "messageKey", f"missing copy key {message_key}; add it to ui-copy.csv or fix the reference")
        trigger = str(row.get("trigger") or "").strip()
        next_action = str(row.get("nextAction") or "").strip()
        if re.search(r"\bis in the .+ state\.", trigger, re.IGNORECASE):
            issues.add(rel["screen-states"], label, "trigger", f"filler trigger '{trigger}' does not name the event; describe the event that causes this state")
        if next_action.lower().startswith("continue from the"):
            issues.add(rel["screen-states"], label, "nextAction", f"filler next action '{next_action}' does not name the buyer's next step; describe the next step")
        # Empty acIds is the named-gap convention: no acceptance criterion covers this state.
        # Keep nextAction to the buyer's next step only; do not add a free-text Named gap marker.
        if "named gap" in next_action.lower():
            issues.add(rel["screen-states"], label, "nextAction", f"named gap marker '{next_action}' belongs in empty acIds, not nextAction; keep the buyer's next step only")
        for ac_id in split_semicolon(row.get("acIds")):
            ac = acs.get(ac_id)
            if ac is None:
                issues.add(rel["screen-states"], label, "acIds", f"unknown acceptance criterion {ac_id}; add it to acceptance-criteria.csv or fix the reference")
                continue
            story_id = str(ac.get("storyId") or "")
            if screen_id not in story_screens.get(story_id, set()):
                issues.add(rel["screen-states"], label, "acIds", f"story {story_id} does not list {screen_id} in screenIds; fix the reference")

    # Data points.
    dp_by_id: dict[str, dict[str, str]] = {}
    seen_source_keys: dict[tuple[str, str, str], str] = {}
    seen_copy_keys: dict[str, str] = {}
    message_points: dict[str, tuple[dict[str, str], set[str]]] = {}
    for row in dp_rows:
        did = str(row.get("id") or "").strip()
        if not did:
            issues.add(rel["data-points"], "?", "id", "missing data point id; add a DP id")
            continue
        if did in dp_by_id:
            issues.add(rel["data-points"], did, "id", "duplicate data point id; make ids unique")
            continue
        dp_by_id[did] = row
        kind = str(row.get("kind") or "").strip()
        source_system = str(row.get("sourceSystem") or "").strip()
        source_object = str(row.get("sourceObject") or "").strip()
        source_field = str(row.get("sourceField") or "").strip()
        api_status = str(row.get("apiStatus") or "").strip()
        api_source = str(row.get("apiSourceId") or "").strip()
        copy_key = str(row.get("copyKey") or "").strip()
        help_key = str(row.get("helpTextKey") or "").strip()
        notes = str(row.get("notes") or "").strip()
        if kind not in KINDS:
            issues.add(rel["data-points"], did, "kind", "kind must be one of text, number, currency, date, image, link, placeholder, accessibilityLabel or message")
        if source_system not in SOURCE_SYSTEMS:
            issues.add(rel["data-points"], did, "sourceSystem", "sourceSystem must be salesforce, erp, pim, cms, integration, computed or ui-copy")
        if source_system in EXTERNAL_SYSTEMS:
            if not source_object:
                issues.add(rel["data-points"], did, "sourceObject", f"{source_system} rows need sourceObject")
            if not source_field:
                issues.add(rel["data-points"], did, "sourceField", f"{source_system} rows need sourceField")
            if api_status not in API_STATUSES:
                issues.add(rel["data-points"], did, "apiStatus", "apiStatus must be verified or proposed for this source")
            if api_status == "verified" and not api_source:
                issues.add(rel["data-points"], did, "apiSourceId", "verified API needs an apiSourceId; add the SRC id of the object reference page")
            if api_source and api_source not in source_ids:
                issues.add(rel["data-points"], did, "apiSourceId", f"unknown source {api_source}; add it to docsources.csv or fix the reference")
            if "__c" in (source_object + " " + source_field).lower() and api_status != "proposed":
                issues.add(rel["data-points"], did, "apiStatus", "custom __c API names must be proposed")
        elif source_system == "computed":
            if not notes:
                issues.add(rel["data-points"], did, "notes", "computed rows need notes naming who computes the value")
        elif source_system == "ui-copy":
            if not copy_key:
                issues.add(rel["data-points"], did, "copyKey", "ui-copy rows need a copyKey")
            if source_object or source_field:
                issues.add(rel["data-points"], did, "sourceObject", "ui-copy rows have no sourceObject or sourceField")
        if kind == "message":
            if source_system != "ui-copy":
                issues.add(rel["data-points"], did, "sourceSystem", "message rows must use sourceSystem ui-copy")
            if not copy_key:
                issues.add(rel["data-points"], did, "copyKey", "message rows need a copyKey")
            if not split_semicolon(row.get("shownInStateIds")):
                issues.add(rel["data-points"], did, "shownInStateIds", "message rows need at least one shownInStateIds value")
        if copy_key and copy_key not in ui_keys:
            issues.add(rel["data-points"], did, "copyKey", f"missing copy key {copy_key}; add it to ui-copy.csv or fix the reference")
        if help_key and help_key not in ui_keys:
            issues.add(rel["data-points"], did, "helpTextKey", f"missing copy key {help_key}; add it to ui-copy.csv or fix the reference")
        if help_key and not str(row.get("helpTextKey") or "").strip():
            issues.add(rel["data-points"], did, "helpTextKey", "helpTextKey must be a ui-copy key")

        component_refs = split_semicolon(row.get("componentIds"))
        if not component_refs:
            issues.add(rel["data-points"], did, "componentIds", "missing componentIds; link the data point to at least one component")
        reached: set[str] = set()
        for component_id in component_refs:
            if component_id not in components:
                issues.add(rel["data-points"], did, "componentIds", f"unknown component {component_id}; use a component id from components.csv")
            else:
                reached |= reached_screens(component_id)
        ac_refs = split_semicolon(row.get("acIds"))
        notes = str(row.get("notes") or "").strip()
        if not ac_refs and not notes.upper().startswith("GAP:"):
            issues.add(rel["data-points"], did, "acIds", "missing acIds; link the data point to at least one acceptance criterion or start notes with GAP:")
        for ac_id in ac_refs:
            ac = acs.get(ac_id)
            if ac is None:
                issues.add(rel["data-points"], did, "acIds", f"unknown acceptance criterion {ac_id}; add it to acceptance-criteria.csv or fix the reference")
                continue
            story_id = str(ac.get("storyId") or "")
            if not (story_screens.get(story_id, set()) & reached):
                issues.add(rel["data-points"], did, "acIds", f"story {story_id} does not list a screen reached by componentIds; fix the link")
        allowed_states: set[str] = set()
        for screen_id in reached:
            allowed_states |= set(states_by_screen.get(screen_id, {}))
        for state_id in split_semicolon(row.get("shownInStateIds")):
            if state_id not in allowed_states:
                issues.add(rel["data-points"], did, "shownInStateIds", f"unknown state {state_id} for the screens reached by componentIds; add a screen-states row or fix the reference")

        if source_object or source_field:
            key = (source_system, source_object, source_field)
            if key in seen_source_keys:
                issues.add(rel["data-points"], did, "sourceObject", f"duplicate of {seen_source_keys[key]}: same sourceSystem, sourceObject and sourceField; keep one row")
            else:
                seen_source_keys[key] = did
        if copy_key:
            if copy_key in seen_copy_keys:
                issues.add(rel["data-points"], did, "copyKey", f"duplicate of {seen_copy_keys[copy_key]}: same copyKey; keep one row")
            else:
                seen_copy_keys[copy_key] = did
        if kind == "message" and source_system == "ui-copy" and copy_key:
            message_points[copy_key] = (row, reached)

    # Every screen-state messageKey must match a message data point copyKey for that screen/state.
    for screen_id, states in sorted(states_by_screen.items()):
        for state_id, row in sorted(states.items()):
            message_key = str(row.get("messageKey") or "").strip()
            if not message_key or message_key not in message_points:
                if message_key and message_key in ui_keys:
                    issues.add(rel["screen-states"], f"{screen_id}/{state_id}", "messageKey", f"no message data point uses copyKey {message_key}; add a kind message row with shownInStateIds {state_id}")
                continue
            message_row, reached = message_points[message_key]
            if screen_id not in reached:
                issues.add(rel["data-points"], str(message_row.get("id") or "?"), "componentIds", f"message row does not reach screen {screen_id}; fix componentIds")
            if state_id not in split_semicolon(message_row.get("shownInStateIds")):
                issues.add(rel["data-points"], str(message_row.get("id") or "?"), "shownInStateIds", f"message row for {message_key} must include state {state_id}")

    # Every listed keyState on a screen that has rows must have a screen-states row.
    screens_with_rows: set[str] = set(states_by_screen)
    for row in dp_rows:
        for component_id in split_semicolon(row.get("componentIds")):
            if component_id in components:
                screens_with_rows |= reached_screens(component_id)
    for screen_id in sorted(screens_with_rows):
        key_states = split_semicolon(external.get(screen_id, {}).get("keyStates")) if screen_id in external else []
        present = set(states_by_screen.get(screen_id, {}))
        for state_id in key_states:
            if state_id not in present:
                issues.add(rel["screen-states"], screen_id, "stateId", f"missing screen state {state_id} listed in external-screens.csv keyStates; add a row")

    return issues.emit()


if __name__ == "__main__":
    sys.exit(main())
