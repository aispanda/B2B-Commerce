#!/usr/bin/env python3
"""Check top-level register arrays exported from DeliveryGuide CSVs.

Runs the exporter in temporary copies of DeliveryGuide with all registers,
one missing register, and all registers missing. Exit 0 only when every case passes.
"""
from __future__ import annotations

import csv
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GUIDE = ROOT / "DeliveryGuide"
REGISTERS = {
    "components": "components.csv",
    "dataPoints": "data-points.csv",
    "screenStates": "screen-states.csv",
}


def emit(code: str, target: str, message: str, fix: str) -> None:
    print(f"ERROR {code} {target}: {message} | fix: {fix}")


def csv_count(path: Path) -> int:
    with path.open(encoding="utf-8", newline="") as handle:
        return sum(1 for _ in csv.DictReader(handle))


def export_fixture(guide_dir: Path) -> dict | None:
    proc = subprocess.run(
        [sys.executable, str(guide_dir / "export_delivery_guide.py")],
        cwd=str(guide_dir),
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        emit("register_export_failed", guide_dir.name, (proc.stderr or proc.stdout or "export failed").strip().splitlines()[0], "Fix the exporter or fixture and rerun.")
        return None
    return json.loads((guide_dir / "data" / "delivery-guide-data.json").read_text(encoding="utf-8"))


def clone_fixture(tmp: Path, name: str) -> Path:
    dest = tmp / name
    shutil.copytree(GUIDE, dest, ignore=shutil.ignore_patterns("__pycache__"))
    return dest


def main() -> int:
    failed = False
    with tempfile.TemporaryDirectory(prefix="register-visibility-") as tmp_name:
        tmp = Path(tmp_name)

        # Fixture 1: all registers present.
        complete = clone_fixture(tmp, "with-registers")
        payload = export_fixture(complete)
        if payload is None:
            return 1
        for key, filename in REGISTERS.items():
            expected = csv_count(GUIDE / "data" / "source" / filename)
            actual = payload.get(key)
            if not isinstance(actual, list) or len(actual) != expected:
                failed = True
                emit("register_visibility", key, f"expected {expected} rows from {filename}, got {len(actual) if isinstance(actual, list) else type(actual).__name__}", "Export the register CSV as a top-level array.")
            if payload.get("meta", {}).get("counts", {}).get(key) != expected:
                failed = True
                emit("register_count", key, f"meta count does not match {filename} ({expected})", "Keep meta.counts in sync with the exported array.")
        if payload.get("components") and not isinstance(payload["components"][0].get("parentIds"), list):
            failed = True
            emit("register_shape", "components", "component parentIds is not a split array", "Split semicolon register fields during export.")
        if payload.get("dataPoints") and not isinstance(payload["dataPoints"][0].get("componentIds"), list):
            failed = True
            emit("register_shape", "dataPoints", "data point componentIds is not a split array", "Split semicolon register fields during export.")
        if payload.get("screenStates") and not isinstance(payload["screenStates"][0].get("disabledComponentIds"), list):
            failed = True
            emit("register_shape", "screenStates", "state disabledComponentIds is not a split array", "Split semicolon register fields during export.")

        # Fixture 2: one register missing (partial handling).
        partial = clone_fixture(tmp, "missing-one-register")
        (partial / "data" / "source" / "data-points.csv").unlink()
        partial_payload = export_fixture(partial)
        if partial_payload is None:
            return 1
        if partial_payload.get("dataPoints") != []:
            failed = True
            emit("missing_register", "dataPoints", "missing data-points.csv did not export as an empty array", "Use [] when a register file is absent.")
        for key, filename in (("components", "components.csv"), ("screenStates", "screen-states.csv")):
            expected = csv_count(GUIDE / "data" / "source" / filename)
            if not isinstance(partial_payload.get(key), list) or len(partial_payload[key]) != expected:
                failed = True
                emit("missing_register", key, f"existing {filename} was not exported when another register was absent", "Keep present registers independent of missing ones.")

        # Fixture 3: all registers missing.
        missing = clone_fixture(tmp, "missing-all-registers")
        for filename in REGISTERS.values():
            (missing / "data" / "source" / filename).unlink()
        missing_payload = export_fixture(missing)
        if missing_payload is None:
            return 1
        for key in REGISTERS:
            if missing_payload.get(key) != []:
                failed = True
                emit("missing_register", key, "absent register did not export as an empty array", "Use [] for a missing register and keep the page empty state safe.")

    if failed:
        print("RESULT: FAIL")
        return 1
    print(f"PASS register visibility: {len(REGISTERS)} top-level arrays; partial and missing register fixtures passed")
    print("RESULT: PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
