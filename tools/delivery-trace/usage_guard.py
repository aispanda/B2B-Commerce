#!/usr/bin/env python3
"""Local Hobby-plan usage guard for delivery trace emission.

Hobby includes 50,000 billable units/month, 2 users and 30-day data access.
The guard uses a conservative estimate: each delivered trace has one trace unit
plus one observation per root/role span (2 + number of roles). It warns at 80%
(40,000 units) and refuses live sends that would exceed 50,000 units.
"""
from __future__ import annotations

import json
import os
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

HOBBY_LIMITS = {
    "monthly_units": 50_000,
    "warning_units": 40_000,
    "users": 2,
    "data_access_days": 30,
    "ingestion_requests_per_minute": 1_000,
    "alerts": 2,
}


class UsageGuardError(RuntimeError):
    """The projected trace would exceed the Hobby usage guard or user limit."""


def estimate_units(record: dict[str, Any]) -> int:
    """Conservative units: 1 trace + 1 root observation + N role observations."""
    return 2 + len(record.get("roles") or [])


def _month(now: datetime | None = None) -> str:
    return (now or datetime.now(timezone.utc)).astimezone(timezone.utc).strftime("%Y-%m")


def default_usage_file(env: dict[str, str] | None = None) -> Path:
    values = {str(k): str(v) for k, v in (os.environ if env is None else env).items()}
    override = values.get("DELIVERY_TRACE_USAGE_FILE", "").strip()
    if override:
        return Path(override).expanduser()
    return Path.home() / ".cache" / "delivery-trace" / "usage.json"


def read_ledger(path: Path) -> dict[str, Any]:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {"months": {}}
    if not isinstance(data, dict) or not isinstance(data.get("months"), dict):
        return {"months": {}}
    return data


def month_usage(path: Path, now: datetime | None = None) -> dict[str, int]:
    months = read_ledger(path).get("months", {})
    entry = months.get(_month(now), {})
    return {"units": int(entry.get("units", 0)), "sends": int(entry.get("sends", 0))}


def check_usage(record: dict[str, Any], usage_file: Path | None = None, now: datetime | None = None) -> dict[str, Any]:
    units = estimate_units(record)
    path = usage_file or default_usage_file()
    current = month_usage(path, now)["units"]
    projected = current + units
    warning = HOBBY_LIMITS["warning_units"] <= projected <= HOBBY_LIMITS["monthly_units"]
    allowed = projected <= HOBBY_LIMITS["monthly_units"]
    result = {
        "allowed": allowed,
        "warning": warning,
        "estimated_units": units,
        "current_units": current,
        "projected_units": projected,
        "limit_units": HOBBY_LIMITS["monthly_units"],
        "warning_units": HOBBY_LIMITS["warning_units"],
        "remaining_units": max(0, HOBBY_LIMITS["monthly_units"] - projected),
        "data_access_days": HOBBY_LIMITS["data_access_days"],
    }
    return result


def ensure_within_usage(record: dict[str, Any], usage_file: Path | None = None, now: datetime | None = None) -> dict[str, Any]:
    result = check_usage(record, usage_file, now)
    if not result["allowed"]:
        raise UsageGuardError(
            f"Hobby usage guard: projected {result['projected_units']} units exceeds {HOBBY_LIMITS['monthly_units']} this month"
        )
    return result


def record_usage(record: dict[str, Any], usage_file: Path | None = None, now: datetime | None = None) -> dict[str, Any]:
    path = usage_file or default_usage_file()
    data = read_ledger(path)
    key = _month(now)
    entry = data.setdefault("months", {}).setdefault(key, {"units": 0, "sends": 0})
    entry["units"] = int(entry.get("units", 0)) + estimate_units(record)
    entry["sends"] = int(entry.get("sends", 0)) + 1
    data["limits"] = dict(HOBBY_LIMITS)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    tmp.replace(path)
    return {"month": key, **entry}


def validate_user_count(user_count: int) -> None:
    if not isinstance(user_count, int) or isinstance(user_count, bool) or user_count < 0:
        raise UsageGuardError("Hobby user count must be a non-negative integer")
    if user_count > HOBBY_LIMITS["users"]:
        raise UsageGuardError(
            f"Hobby user limit is {HOBBY_LIMITS['users']} users; {user_count} would require a paid plan"
        )
