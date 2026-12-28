#!/usr/bin/env python3
"""Fail if this repository contains executable or macro-enabled file types.

Usage: python3 tools/check_repo_files.py
Scans tracked and non-ignored untracked files anywhere in the repo.
"""
from __future__ import annotations

import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

FORBIDDEN_EXT = {
    # Office macro-enabled and legacy binary formats
    ".xlsm", ".xlsb", ".xlam", ".xla", ".xltm", ".xll", ".xls", ".xlt",
    ".docm", ".dotm", ".doc", ".dot",
    ".pptm", ".potm", ".ppsm", ".sldm", ".ppam", ".ppa", ".ppt", ".pot", ".pps",
    ".vsdm", ".vssm", ".vstm",
    # Executables, libraries, installers and loaders
    ".exe", ".dll", ".com", ".scr", ".pif", ".cpl", ".scf", ".lnk", ".reg",
    ".msi", ".msp", ".mst", ".gadget", ".application", ".jar", ".class",
    ".pyc", ".pyo", ".pyd", ".so", ".dylib", ".dmg", ".pkg", ".deb", ".rpm",
    ".apk", ".appimage", ".command",
    # Script types that run outside the source build
    ".bat", ".cmd", ".ps1", ".psm1", ".vbs", ".vbe", ".wsf", ".wsh", ".hta",
}
OFFICE_ZIP = {".xlsx", ".docx", ".pptx"}
EXEC_MAGIC = (
    b"MZ", b"\x7fELF",
    b"\xfe\xed\xfa\xce", b"\xfe\xed\xfa\xcf", b"\xce\xfa\xed\xfe", b"\xcf\xfa\xed\xfe",
    b"\xca\xfe\xba\xbe",
)


def repo_files() -> list[Path]:
    try:
        out = subprocess.run(
            ["git", "-C", str(ROOT), "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
            check=True, capture_output=True,
        ).stdout
        paths = []
        seen = set()
        for chunk in out.split(b"\0"):
            if not chunk:
                continue
            path = ROOT / chunk.decode("utf-8", "surrogateescape")
            if path.is_file() and path not in seen:
                seen.add(path)
                paths.append(path)
        return sorted(paths)
    except Exception:
        skip = {".git", "node_modules", "__pycache__", ".venv", "venv", "dist", "build", ".pytest_cache"}
        return sorted(
            p for p in ROOT.rglob("*")
            if p.is_file() and not any(part in skip for part in p.parts)
        )


def check_file(path: Path) -> str | None:
    ext = path.suffix.lower()
    if ext in FORBIDDEN_EXT:
        return f"forbidden extension {ext}"
    try:
        head = path.read_bytes()[:4]
    except OSError as exc:
        return f"unreadable: {exc}"
    if any(head.startswith(magic) for magic in EXEC_MAGIC):
        return "executable binary signature"
    if ext in OFFICE_ZIP and zipfile.is_zipfile(path):
        try:
            with zipfile.ZipFile(path) as archive:
                if any("vbaproject.bin" in name.lower() for name in archive.namelist()):
                    return "embedded macro project"
        except zipfile.BadZipFile:
            pass
    return None


def main() -> int:
    bad = []
    files = repo_files()
    for path in files:
        reason = check_file(path)
        if reason:
            bad.append((path.relative_to(ROOT).as_posix(), reason))
    if bad:
        for rel, reason in bad:
            print(f"FAIL: {rel}: {reason}")
        print(f"RESULT: FAIL ({len(bad)} forbidden file(s))")
        return 1
    print(f"PASS: {len(files)} files checked; no executable or macro file types")
    print("RESULT: PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
