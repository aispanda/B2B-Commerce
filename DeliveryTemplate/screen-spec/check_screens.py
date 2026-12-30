#!/usr/bin/env python3
"""Check shared screen specifications, element mappings and token roles. Stdlib only.

Usage: python3 check_screens.py --root <guide dir> --mode draft|publish

A guide dir contains CSV data under data/source (or at its root) and screen specs
under data/source/screens, screens/, or directly at the root for a small example.
One line is printed per problem: file: id: property: expected fix.
Exit 1 on any error; warnings do not cause a non-zero exit.
"""
from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from pathlib import Path

ELEMENT_ID_RE = re.compile(r"^[a-z][a-z0-9]*(\.[a-z0-9]+)*$")
ALIAS_RE = re.compile(r"^\{([^{}]+)\}$")
PLATFORM_TERMS = ("lwr", "apex", "dxp", "experience builder", "react", "storybook")
DISPOSITIONS = {"standard", "configure", "custom", "gap"}


class Issues:
    def __init__(self) -> None:
        self.rows: list[tuple[str, str, str, str, str]] = []
        self._seen: set[tuple[str, str, str, str, str]] = set()

    def add(self, severity: str, file: str, ident: str, prop: str, fix: str) -> None:
        key = (severity, file, ident, prop, fix)
        if key not in self._seen:
            self._seen.add(key)
            self.rows.append(key)

    def code(self) -> int:
        return 1 if any(row[0] == "error" for row in self.rows) else 0

    def emit(self) -> None:
        for _severity, file, ident, prop, fix in self.rows:
            print(f"{file}: {ident}: {prop}: {fix}")


def read_csv(path: Path) -> list[dict[str, str]]:
    if not path.is_file():
        return []
    with path.open(encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle))


def ids_from_csv(path: Path, preferred: str = "id") -> set[str]:
    rows = read_csv(path)
    if not rows:
        return set()
    key = preferred if preferred in rows[0] else next(iter(rows[0]))
    return {str(row.get(key) or "").strip() for row in rows if str(row.get(key) or "").strip()}


def split_semicolon(value: object) -> list[str]:
    return [part.strip() for part in str(value or "").split(";") if part.strip()]


def relative_path(path: Path, root: Path) -> str:
    try:
        return path.relative_to(root).as_posix()
    except ValueError:
        return path.name


def collect_token_paths(obj: object, prefix: str = "") -> list[str]:
    if not isinstance(obj, dict):
        return []
    if "$value" in obj:
        return [prefix] if prefix else []
    paths: list[str] = []
    for key, value in obj.items():
        if str(key).startswith("$"):
            continue
        path = f"{prefix}.{key}" if prefix else str(key)
        paths.extend(collect_token_paths(value, path))
    return paths


class TokenSet:
    def __init__(self, data: object, rel: str) -> None:
        self.data = data
        self.rel = rel
        self.paths = collect_token_paths(data)

    def token_at(self, path: str) -> dict | None:
        current = self.data
        for part in path.split("."):
            if not isinstance(current, dict) or part not in current:
                return None
            current = current[part]
        return current if isinstance(current, dict) and "$value" in current else None

    def resolve(self, path: str, seen: list[str] | None = None) -> tuple[str, str | None]:
        seen = seen or []
        if path in seen:
            return "cycle", " -> ".join(seen + [path])
        token = self.token_at(path)
        if token is None:
            return "missing_path", path
        value = token.get("$value")
        if isinstance(value, str):
            match = ALIAS_RE.fullmatch(value.strip())
            if match:
                target = match.group(1).strip()
                if self.token_at(target) is None:
                    return "missing_alias", target
                return self.resolve(target, seen + [path])
        return "ok", None


def main() -> int:
    parser = argparse.ArgumentParser(description="Check screen specs and mappings.")
    parser.add_argument("--root", required=True, help="guide directory")
    parser.add_argument("--mode", choices=("draft", "publish"), default="draft")
    args = parser.parse_args()

    root = Path(args.root).resolve()
    if not root.is_dir():
        print(f"{root}: root: directory not found; pass a valid guide directory")
        return 1

    data_dir = root / "data" / "source"
    csv_dir = data_dir if data_dir.is_dir() else root
    if (csv_dir / "screens").is_dir():
        screens_dir: Path | None = csv_dir / "screens"
        recursive = True
    elif (root / "screens").is_dir():
        screens_dir = root / "screens"
        recursive = True
    elif data_dir.is_dir():
        screens_dir = None
        recursive = False
    else:
        screens_dir = root
        recursive = False

    external_rows = read_csv(csv_dir / "external-screens.csv")
    external = {str(row.get("id") or "").strip(): row for row in external_rows if row.get("id")}
    ac_rows = read_csv(csv_dir / "acceptance-criteria.csv")
    acs = {str(row.get("id") or "").strip(): row for row in ac_rows if row.get("id")}
    story_rows = read_csv(csv_dir / "stories.csv")
    stories = {str(row.get("id") or "").strip(): row for row in story_rows if row.get("id")}
    ui_rows = read_csv(csv_dir / "ui-copy.csv")
    ui_keys = {str(row.get("key") or "").strip() for row in ui_rows if row.get("key")}
    source_ids = ids_from_csv(csv_dir / "sources.csv")
    components_path = csv_dir / "components.csv"
    component_ids = ids_from_csv(components_path) if components_path.is_file() else None

    token_candidates: list[Path] = []
    if screens_dir is not None:
        token_candidates.append(screens_dir / "storefront-tokens.json")
    token_candidates.extend([
        csv_dir / "storefront-tokens.json",
        root / "storefront-tokens.json",
        root / "design" / "storefront-tokens.json",
    ])
    token_path = next((p for p in token_candidates if p.is_file()), None)
    tokens: TokenSet | None = None
    issues = Issues()
    if token_path is not None:
        token_rel = relative_path(token_path, root)
        try:
            tokens = TokenSet(json.loads(token_path.read_text(encoding="utf-8")), token_rel)
        except Exception as exc:  # noqa: BLE001
            issues.add("error", token_rel, "json", "parse", f"invalid JSON: {exc}")

    json_files: list[Path] = []
    if screens_dir is not None and screens_dir.is_dir():
        json_files = sorted(
            screens_dir.rglob("*.json") if recursive else screens_dir.glob("*.json")
        )

    screens: list[tuple[Path, dict]] = []
    mappings: list[tuple[Path, dict]] = []
    for path in json_files:
        if path.name == "storefront-tokens.json":
            continue
        rel = relative_path(path, root)
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except Exception as exc:  # noqa: BLE001
            issues.add("error", rel, "json", "parse", f"invalid JSON: {exc}")
            continue
        if not isinstance(data, dict):
            continue
        if "platform" in data and "entries" in data:
            mappings.append((path, data))
        elif "sections" in data or "states" in data:
            screens.append((path, data))

    screen_elements: dict[str, set[str]] = {}
    for _path, data in screens:
        sid = str(data.get("screenId") or "").strip()
        ids: set[str] = set()
        for section in data.get("sections") or []:
            if isinstance(section, dict):
                for element in section.get("elements") or []:
                    if isinstance(element, dict) and isinstance(element.get("id"), str):
                        ids.add(element["id"])
        if sid:
            screen_elements.setdefault(sid, set()).update(ids)

    strict = args.mode == "publish"
    ref_severity = "error" if strict else "warning"
    copy_severity = "error" if strict else "warning"
    reported_token_paths: set[str] = set()

    def check_ac(rel: str, screen_id: str, ref: object) -> None:
        ref_id = str(ref or "")
        ac = acs.get(ref_id)
        if ac is None:
            issues.add(ref_severity, rel, ref_id or "?", "acRefs", "unknown acceptance criterion; add it to acceptance-criteria.csv or fix the reference")
            return
        story_id = str(ac.get("storyId") or "")
        story = stories.get(story_id)
        if story is None:
            issues.add(ref_severity, rel, ref_id, "acRefs", f"story {story_id} not found in stories.csv; add the story or fix the reference")
            return
        if screen_id not in split_semicolon(story.get("screenIds")):
            issues.add(ref_severity, rel, ref_id, "acRefs", f"story {story_id} does not list {screen_id} in screenIds; update the story or the reference")

    def check_copy(rel: str, ident: str, prop: str, key: object) -> None:
        key_s = str(key or "")
        if not key_s or key_s not in ui_keys:
            issues.add(copy_severity, rel, key_s or "?", prop, "missing copy key; add it to ui-copy.csv or use an existing key")

    def token_issue(rel: str, ident: str, role: str) -> None:
        if tokens is None:
            return
        if tokens.token_at(role) is None:
            issues.add("error", rel, ident, "tokenRole", f"missing token {role}; add it to storefront-tokens.json or use an existing token")
            return
        reported_token_paths.add(role)
        status, detail = tokens.resolve(role)
        if status == "missing_alias":
            issues.add("error", rel, ident, "tokenRole", f"alias to missing token {detail}; point the alias at an existing token or add {detail}")
        elif status == "cycle":
            issues.add("error", rel, ident, "tokenRole", f"token alias cycle {detail}; break the alias loop")

    for path, data in screens:
        rel = relative_path(path, root)
        screen_id = str(data.get("screenId") or "").strip()
        if not screen_id or screen_id not in external:
            issues.add("error", rel, screen_id or "?", "screenId", "screen not found in external-screens.csv; add the screen row or fix the id")

        states = [s for s in (data.get("states") or []) if isinstance(s, dict)]
        sections = [s for s in (data.get("sections") or []) if isinstance(s, dict)]
        gaps = [g for g in (data.get("gaps") or []) if isinstance(g, dict)]
        elements: list[tuple[dict, int]] = []
        for section in sections:
            for element in section.get("elements") or []:
                if isinstance(element, dict):
                    elements.append((element, len(elements)))

        # Rule 2: element ids are unique and match the required pattern.
        seen_element_ids: set[str] = set()
        for element, _index in elements:
            element_id = element.get("id")
            if not isinstance(element_id, str) or not ELEMENT_ID_RE.fullmatch(element_id):
                issues.add("error", rel, str(element_id or "?"), "elements.id", "invalid element id; use lowercase words separated by dots")
                continue
            if element_id in seen_element_ids:
                issues.add("error", rel, element_id, "elements.id", "duplicate element id; make element ids unique within the screen")
            seen_element_ids.add(element_id)

        # Rule 3: acceptance criteria exist and their story lists this screen.
        for state in states:
            for ref in state.get("acRefs") or []:
                check_ac(rel, screen_id, ref)
        for element, _index in elements:
            for ref in element.get("acRefs") or []:
                check_ac(rel, screen_id, ref)

        # Rule 4: label and heading keys exist in ui-copy.csv.
        for state in states:
            check_copy(rel, str(state.get("id") or "?"), "labelKey", state.get("labelKey"))
        for section in sections:
            check_copy(rel, str(section.get("id") or "?"), "headingKey", section.get("headingKey"))
        for element, _index in elements:
            check_copy(rel, str(element.get("id") or "?"), "labelKey", element.get("labelKey"))

        # Rule 5: component ids exist when components.csv is present.
        if component_ids is not None:
            for element, _index in elements:
                comp = str(element.get("componentId") or "")
                if comp not in component_ids:
                    issues.add("error", rel, str(element.get("id") or "?"), "componentId", f"component {comp or '?'} not found in components.csv; add the component or fix the id")

        # Rule 6: element token roles resolve and token aliases are valid.
        if tokens is not None:
            for element, _index in elements:
                token_issue(rel, str(element.get("id") or "?"), str(element.get("tokenRole") or ""))

        # Rule 7: each screen keyState is covered by a state or a gap entry.
        key_states = split_semicolon(external.get(screen_id, {}).get("keyStates")) if screen_id in external else []
        state_ids = {str(s.get("id") or "") for s in states}
        gap_text = " ".join(f"{g.get('id', '')} {g.get('text', '')}" for g in gaps).lower()
        for key_state in key_states:
            if key_state in state_ids:
                continue
            if key_state.lower() in gap_text:
                continue
            issues.add("error", rel, key_state, "states", "key state missing; add a matching state or record it in gaps")

        # Rule 8: action destinations resolve to a screen or a screen element.
        for element, _index in elements:
            action = element.get("action")
            if not isinstance(action, dict):
                continue
            dest = action.get("destination")
            if not isinstance(dest, str) or not dest.strip():
                issues.add("error", rel, str(element.get("id") or "?"), "action.destination", "missing destination; use a screen id or screenId/elementId")
                continue
            target_screen, _, target_element = dest.partition("/")
            if target_screen not in external:
                issues.add("error", rel, str(element.get("id") or "?"), "action.destination", f"screen {target_screen} not found in external-screens.csv; fix the destination")
            elif target_element:
                if target_element not in screen_elements.get(target_screen, set()):
                    issues.add("error", rel, str(element.get("id") or "?"), "action.destination", f"element {target_element} not found in screen {target_screen}; fix the destination")

        # Rule 11: shared specs carry no platform terms.
        raw_lower = path.read_text(encoding="utf-8").lower()
        for term in PLATFORM_TERMS:
            if re.search(r"(?<![a-z0-9])" + re.escape(term) + r"(?![a-z0-9])", raw_lower):
                issues.add("error", rel, screen_id or "?", "platformTerms", f"platform term '{term}'; remove platform specific wording from the shared screen spec")

    # Rule 6: any remaining token alias problem not reached through a tokenRole.
    if tokens is not None:
        for token_path_name in sorted(tokens.paths):
            if token_path_name in reported_token_paths:
                continue
            status, detail = tokens.resolve(token_path_name)
            if status == "missing_alias":
                issues.add("error", tokens.rel, token_path_name, "$value", f"alias to missing token {detail}; point the alias at an existing token or add {detail}")
            elif status == "cycle":
                issues.add("error", tokens.rel, token_path_name, "$value", f"token alias cycle {detail}; break the alias loop")

    # Rule 9 and 10: mapping files point at real elements and sources.
    for path, data in sorted(mappings, key=lambda item: relative_path(item[0], root)):
        rel = relative_path(path, root)
        screen_id = str(data.get("screenId") or "").strip()
        platform = str(data.get("platform") or "").strip()
        if platform not in ("lwr", "headless"):
            issues.add("error", rel, screen_id or "?", "platform", "platform must be lwr or headless; fix the mapping file")
        spec_ids = screen_elements.get(screen_id)
        if spec_ids is None:
            issues.add("error", rel, screen_id or "?", "screenId", "no matching screen spec found; add the shared screen spec or fix the screen id")
            spec_ids = set()
        entries = [entry for entry in (data.get("entries") or []) if isinstance(entry, dict)]
        counts: dict[str, int] = {}
        for entry in entries:
            element_id = str(entry.get("elementId") or "")
            counts[element_id] = counts.get(element_id, 0) + 1
            if element_id not in spec_ids:
                issues.add("error", rel, element_id or "?", "elementId", "not found in the shared screen spec; fix the id or add the element")
            disposition = str(entry.get("disposition") or "")
            if disposition not in DISPOSITIONS:
                issues.add("error", rel, element_id or "?", "disposition", "must be standard, configure, custom or gap")
            for source_id in entry.get("sourceIds") or []:
                if str(source_id) not in source_ids:
                    issues.add("error", rel, element_id or "?", "sourceIds", f"unknown source {source_id}; add it to sources.csv or fix the reference")
            if disposition == "gap" and not str(entry.get("note") or "").strip():
                issues.add("error", rel, element_id or "?", "note", "gap disposition requires a note; explain what is missing")
        if strict:
            for element_id in sorted(spec_ids):
                count = counts.get(element_id, 0)
                if count == 0:
                    issues.add("error", rel, element_id, "entries", "missing mapping entry for shared element; add exactly one entry per platform file")
                elif count > 1:
                    issues.add("error", rel, element_id, "entries", "duplicate mapping entry; keep exactly one entry per element per platform file")

    issues.emit()
    return issues.code()


if __name__ == "__main__":
    sys.exit(main())
