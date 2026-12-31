#!/usr/bin/env python3
"""Verify build-spec source quotes against cached or fetched official pages. Stdlib only.

Usage: python3 verify_quotes.py --specs <spec files...> [--cache <dir>]

Prints one line per sourceQuotes entry: PASS, FAIL (not on page) or UNVERIFIED.
Exits 1 if any entry is FAIL or UNVERIFIED.
"""
from __future__ import annotations

import argparse
import ast
import csv
import hashlib
import html
import json
import re
import sys
import tempfile
import unicodedata
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

BASE = Path(__file__).resolve().parent
SOURCES = BASE.parent / "data" / "source" / "docsources.csv"
ALLOWED_HOSTS = {
    "help.salesforce.com",
    "developer.salesforce.com",
    "trailhead.salesforce.com",
    "resources.docs.salesforce.com",
}
QUOTE_TRANS = str.maketrans({
    "\u2018": "'", "\u2019": "'", "\u201c": '"', "\u201d": '"',
    "\u2013": "-", "\u2014": "-", "\u00a0": " ",
})


class TextParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.parts: list[str] = []
        self.skip = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag in ("script", "style", "noscript"):
            self.skip += 1

    def handle_endtag(self, tag: str) -> None:
        if tag in ("script", "style", "noscript") and self.skip:
            self.skip -= 1

    def handle_data(self, data: str) -> None:
        if not self.skip:
            self.parts.append(data)


def html_to_text(raw: str) -> str:
    parser = TextParser()
    parser.feed(raw)
    return html.unescape(" ".join(parser.parts))


def normalise(value: str) -> str:
    value = value.translate(QUOTE_TRANS)
    value = unicodedata.normalize("NFKC", value)
    return re.sub(r"\s+", " ", value).strip().casefold()


def parse_value(raw: str) -> str:
    raw = raw.strip()
    if raw.startswith('"'):
        try:
            return json.loads(raw)
        except Exception:
            return raw.strip('"')
    if raw.startswith("'"):
        try:
            return ast.literal_eval(raw)
        except Exception:
            return raw.strip("'")
    return re.sub(r"\s+#.*$", "", raw).strip()


def parse_source_quotes(text: str) -> list[dict[str, str]]:
    lines = text.splitlines()
    start = None
    for i, line in enumerate(lines):
        if re.match(r"^sourceQuotes\s*:", line):
            start = i
            break
    if start is None:
        return []
    rest = lines[start].split(":", 1)[1].strip()
    if rest == "[]":
        return []
    entries: list[dict[str, str]] = []
    current: dict[str, str] | None = None
    for line in lines[start + 1:]:
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if not line[0].isspace():
            break
        stripped = line.strip()
        if stripped.startswith("- "):
            if current is not None:
                entries.append(current)
            current = {}
            stripped = stripped[2:].strip()
        if current is None or ":" not in stripped:
            continue
        key, value = stripped.split(":", 1)
        current[key.strip()] = parse_value(value)
    if current is not None:
        entries.append(current)
    return entries


def read_sources() -> dict[str, str]:
    if not SOURCES.is_file():
        return {}
    with SOURCES.open(encoding="utf-8", newline="") as handle:
        return {row.get("id", ""): row.get("url", "") for row in csv.DictReader(handle)}


def cache_path(cache_dir: Path, url: str) -> Path:
    return cache_dir / (hashlib.sha256(url.encode("utf-8")).hexdigest()[:20] + ".txt")


def fetch_page(url: str, cache_dir: Path) -> tuple[str | None, str | None]:
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme not in ("https", "http") or parsed.hostname not in ALLOWED_HOSTS:
        return None, "source host not allowed"
    cached = cache_path(cache_dir, url)
    if cached.is_file():
        return html_to_text(cached.read_text(encoding="utf-8", errors="replace")), None
    request = urllib.request.Request(url, headers={
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml",
    })
    try:
        with urllib.request.urlopen(request, timeout=25) as response:
            status = getattr(response, "status", 200)
            if status != 200:
                return None, f"HTTP {status}"
            raw = response.read().decode("utf-8", errors="replace")
    except Exception as exc:  # noqa: BLE001
        return None, str(exc)
    text = html_to_text(raw)
    cache_dir.mkdir(parents=True, exist_ok=True)
    cached.write_text(text, encoding="utf-8")
    return text, None


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify sourceQuotes against official pages.")
    parser.add_argument("--specs", nargs="+", required=True, help="one or more build spec files")
    parser.add_argument("--cache", default=str(Path(tempfile.gettempdir()) / "b2b-quote-cache"))
    args = parser.parse_args()
    cache_dir = Path(args.cache).expanduser().resolve()
    sources = read_sources()
    failed = False
    for spec_path_str in args.specs:
        spec_path = Path(spec_path_str)
        entries = parse_source_quotes(spec_path.read_text(encoding="utf-8")) if spec_path.is_file() else []
        for entry in entries:
            ac_id = entry.get("acId") or "?"
            source_id = entry.get("sourceId") or ""
            quote = entry.get("quote") or ""
            if not quote.strip():
                print(f"ERROR quote_unverified {spec_path.name}:{ac_id}: quote is empty | fix: Provide a non-empty quote.")
                failed = True
                continue
            url = sources.get(source_id)
            if not url:
                print(f"ERROR quote_unverified {spec_path.name}:{ac_id}: source not found in docsources.csv | fix: Use an existing source id.")
                failed = True
                continue
            text, reason = fetch_page(url, cache_dir)
            if text is None:
                if reason == "source host not allowed":
                    print(f"ERROR quote_source_not_allowed {spec_path.name}:{ac_id}: source host is not allowed | fix: Use an allowed official Salesforce host.")
                else:
                    print(f"ERROR quote_unverified {spec_path.name}:{ac_id}: page could not be fetched or needs a browser to render | fix: Cache the rendered official page or try again.")
                failed = True
                continue
            if normalise(quote) in normalise(text):
                print(f"INFO quote_verified {spec_path.name}:{ac_id}: quote found on official page (PASS) | fix: none")
            else:
                print(f"ERROR quote_not_on_page {spec_path.name}:{ac_id}: quote is not on the page | fix: Copy the exact wording from the official page or add a gap.")
                failed = True
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
