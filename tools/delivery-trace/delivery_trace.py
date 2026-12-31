#!/usr/bin/env python3
"""Metadata-only delivery run trace schema and Langfuse OTLP emitter.

Default mode is dry-run: it produces an OTLP/HTTP JSON payload locally without
network access. Live mode sends to Langfuse's OpenTelemetry endpoint only when
the owner-provided keys are present in the environment.

No prompts, responses, transcripts, secrets or private content are accepted by
the schema. Unknown fields are rejected rather than passed through.
"""
from __future__ import annotations

import hashlib
import json
import math
import os
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Callable

from usage_guard import (
    UsageGuardError,
    default_usage_file,
    ensure_within_usage,
    estimate_units,
    record_usage,
    validate_user_count,
)

SCHEMA_VERSION = "1.0"
ROLES = ("coordinator", "primary_implementer", "quality_engineer", "frontier_review")
RUN_STATUSES = ("done", "stopped", "blocked", "failed")
CHECK_STATUSES = ("PASS", "FAIL", "SKIPPED", "NOT RUN")
PRIORITIES = ("high", "normal", "low")
OTEL_INGESTION_VERSION = "4"
DEFAULT_BASE_URL = "https://cloud.langfuse.com"
MAX_TEXT_LENGTH = 240


class SchemaError(ValueError):
    """The record does not match the metadata-only delivery trace schema."""


class ConfigurationError(RuntimeError):
    """Live emission cannot run without the required secure environment keys."""


class TraceSendError(RuntimeError):
    """The OTLP request could not be delivered or was rejected."""


def load_schema() -> dict[str, Any]:
    return json.loads((Path(__file__).resolve().parent / "schema.json").read_text(encoding="utf-8"))


def _is_bool(value: Any) -> bool:
    return isinstance(value, bool)


def _is_number(value: Any) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(float(value))


def _no_unknown(obj: dict[str, Any], allowed: set[str], path: str) -> None:
    extra = sorted(set(obj) - allowed)
    if extra:
        raise SchemaError(f"{path}: unknown field(s) not allowed in metadata-only schema: {', '.join(extra)}")


def _require(obj: dict[str, Any], key: str, path: str) -> Any:
    if key not in obj:
        raise SchemaError(f"{path}: missing required field '{key}'")
    return obj[key]


def _text(value: Any, path: str, *, max_len: int = MAX_TEXT_LENGTH) -> str:
    if not isinstance(value, str) or not value.strip():
        raise SchemaError(f"{path}: must be a non-empty string")
    if len(value) > max_len or "\n" in value or "\r" in value:
        raise SchemaError(f"{path}: must be a single-line metadata string of at most {max_len} characters")
    return value.strip()


def _timestamp(value: Any, path: str) -> datetime:
    text = _text(value, path, max_len=64)
    try:
        dt = datetime.fromisoformat(text.replace("Z", "+00:00"))
    except ValueError as exc:
        raise SchemaError(f"{path}: must be ISO 8601 with timezone") from exc
    if dt.tzinfo is None:
        raise SchemaError(f"{path}: must include a timezone")
    return dt.astimezone(timezone.utc)


def _number(value: Any, path: str, *, minimum: float = 0.0) -> float:
    if not _is_number(value) or float(value) < minimum:
        raise SchemaError(f"{path}: must be a finite number >= {minimum}")
    return float(value)


def _validate_tokens(tokens: Any, path: str) -> None:
    if not isinstance(tokens, dict):
        raise SchemaError(f"{path}: must be an object with input/output/total")
    _no_unknown(tokens, {"input", "output", "total"}, path)
    for key in ("input", "output", "total"):
        value = _require(tokens, key, path)
        if not isinstance(value, int) or isinstance(value, bool) or value < 0:
            raise SchemaError(f"{path}.{key}: must be a non-negative integer")


def validate_record(record: Any) -> dict[str, Any]:
    """Validate and return the same metadata-only record, or raise SchemaError."""
    if not isinstance(record, dict):
        raise SchemaError("record: must be a JSON object")
    _no_unknown(record, {"schema_version", "run_id", "brief", "run", "roles", "checks", "merge", "caught_by"}, "record")
    if _require(record, "schema_version", "record") != SCHEMA_VERSION:
        raise SchemaError(f"record.schema_version: must be {SCHEMA_VERSION!r}")
    _text(_require(record, "run_id", "record"), "record.run_id", max_len=160)

    brief = _require(record, "brief", "record")
    if not isinstance(brief, dict):
        raise SchemaError("record.brief: must be an object")
    _no_unknown(brief, {"id", "subject", "priority"}, "brief")
    _text(_require(brief, "id", "brief"), "brief.id", max_len=160)
    _text(_require(brief, "subject", "brief"), "brief.subject", max_len=200)
    if _require(brief, "priority", "brief") not in PRIORITIES:
        raise SchemaError("brief.priority: must be high, normal or low")

    run = _require(record, "run", "record")
    if not isinstance(run, dict):
        raise SchemaError("record.run: must be an object")
    _no_unknown(run, {"started_at", "ended_at", "status", "cycle_minutes"}, "run")
    started = _timestamp(_require(run, "started_at", "run"), "run.started_at")
    ended = _timestamp(_require(run, "ended_at", "run"), "run.ended_at")
    if ended < started:
        raise SchemaError("run.ended_at: must not be before run.started_at")
    if _require(run, "status", "run") not in RUN_STATUSES:
        raise SchemaError("run.status: must be done, stopped, blocked or failed")
    _number(_require(run, "cycle_minutes", "run"), "run.cycle_minutes")

    roles = _require(record, "roles", "record")
    if not isinstance(roles, list) or not roles:
        raise SchemaError("record.roles: must be a non-empty list")
    seen_roles = set()
    for index, role in enumerate(roles):
        path = f"roles[{index}]"
        if not isinstance(role, dict):
            raise SchemaError(f"{path}: must be an object")
        _no_unknown(role, {"role", "model", "started_at", "ended_at", "status", "tokens", "cost_usd"}, path)
        role_name = _require(role, "role", path)
        if role_name not in ROLES:
            raise SchemaError(f"{path}.role: must be one of {', '.join(ROLES)}")
        if role_name in seen_roles:
            raise SchemaError(f"{path}.role: duplicate role {role_name!r}")
        seen_roles.add(role_name)
        _text(_require(role, "model", path), f"{path}.model", max_len=160)
        if "started_at" in role:
            _timestamp(role["started_at"], f"{path}.started_at")
        if "ended_at" in role:
            _timestamp(role["ended_at"], f"{path}.ended_at")
        if "status" in role and role["status"] not in RUN_STATUSES:
            raise SchemaError(f"{path}.status: must be done, stopped, blocked or failed")
        _validate_tokens(_require(role, "tokens", path), f"{path}.tokens")
        _number(_require(role, "cost_usd", path), f"{path}.cost_usd")

    checks = _require(record, "checks", "record")
    if not isinstance(checks, list):
        raise SchemaError("record.checks: must be a list")
    for index, check in enumerate(checks):
        path = f"checks[{index}]"
        if not isinstance(check, dict):
            raise SchemaError(f"{path}: must be an object")
        _no_unknown(check, {"name", "status", "count"}, path)
        _text(_require(check, "name", path), f"{path}.name", max_len=120)
        if _require(check, "status", path) not in CHECK_STATUSES:
            raise SchemaError(f"{path}.status: must be one of {', '.join(CHECK_STATUSES)}")
        if "count" in check:
            value = check["count"]
            if not isinstance(value, int) or isinstance(value, bool) or value < 0:
                raise SchemaError(f"{path}.count: must be a non-negative integer")

    merge = _require(record, "merge", "record")
    if not isinstance(merge, dict):
        raise SchemaError("record.merge: must be an object")
    _no_unknown(merge, {"authorized", "performed", "commit"}, "merge")
    if not _is_bool(_require(merge, "authorized", "merge")):
        raise SchemaError("merge.authorized: must be boolean")
    if not _is_bool(_require(merge, "performed", "merge")):
        raise SchemaError("merge.performed: must be boolean")
    if "commit" in merge and merge["commit"] is not None:
        _text(merge["commit"], "merge.commit", max_len=64)
    if merge["performed"] and not merge.get("commit"):
        raise SchemaError("merge.commit: required when merge.performed is true")

    caught = _require(record, "caught_by", "record")
    if not isinstance(caught, list):
        raise SchemaError("record.caught_by: must be a list")
    for index, item in enumerate(caught):
        path = f"caught_by[{index}]"
        if not isinstance(item, dict):
            raise SchemaError(f"{path}: must be an object")
        _no_unknown(item, {"role", "finding", "phase"}, path)
        if _require(item, "role", path) not in ROLES:
            raise SchemaError(f"{path}.role: must be one of {', '.join(ROLES)}")
        _text(_require(item, "finding", path), f"{path}.finding")
        _text(_require(item, "phase", path), f"{path}.phase", max_len=80)
    return record


def _nanos(dt: datetime) -> str:
    return str(int(dt.timestamp() * 1_000_000_000))


def _any_value(value: Any) -> dict[str, Any]:
    if isinstance(value, bool):
        return {"boolValue": value}
    if isinstance(value, int) and not isinstance(value, bool):
        return {"intValue": str(value)}
    if isinstance(value, float):
        return {"doubleValue": value}
    if isinstance(value, (list, tuple)):
        return {"arrayValue": {"values": [_any_value(item) for item in value]}}
    return {"stringValue": str(value)}


def _attr(key: str, value: Any) -> dict[str, Any]:
    return {"key": key, "value": _any_value(value)}


def _json_text(value: Any) -> str:
    return json.dumps(value, separators=(",", ":"), ensure_ascii=False, sort_keys=True)


def _trace_id(run_id: str) -> str:
    return hashlib.sha256(f"delivery-trace:{run_id}".encode("utf-8")).hexdigest()[:32]


def _span_id(trace_id: str, label: str) -> str:
    return hashlib.sha256(f"{trace_id}:{label}".encode("utf-8")).hexdigest()[:16]


def _trace_attributes(record: dict[str, Any]) -> list[dict[str, Any]]:
    brief, run = record["brief"], record["run"]
    roles = record["roles"]
    checks = record["checks"]
    merge = record["merge"]
    caught = record["caught_by"]
    total_input = sum(role["tokens"]["input"] for role in roles)
    total_output = sum(role["tokens"]["output"] for role in roles)
    total_tokens = sum(role["tokens"]["total"] for role in roles)
    total_cost = round(sum(float(role["cost_usd"]) for role in roles), 8)
    counts = {status: 0 for status in CHECK_STATUSES}
    for check in checks:
        counts[check["status"]] += 1
    caught_roles = ",".join(sorted({item["role"] for item in caught})) or "none"
    attrs = [
        _attr("langfuse.trace.name", "delivery.run"),
        _attr("langfuse.session.id", record["run_id"]),
        _attr("langfuse.release", f"delivery-trace@{SCHEMA_VERSION}"),
        _attr("langfuse.trace.tags", ["delivery", run["status"], "merge" if merge["performed"] else "no-merge"]),
        _attr("langfuse.trace.metadata.schema_version", SCHEMA_VERSION),
        _attr("langfuse.trace.metadata.run_id", record["run_id"]),
        _attr("langfuse.trace.metadata.brief_id", brief["id"]),
        _attr("langfuse.trace.metadata.brief_subject", brief["subject"]),
        _attr("langfuse.trace.metadata.brief_priority", brief["priority"]),
        _attr("langfuse.trace.metadata.run_status", run["status"]),
        _attr("langfuse.trace.metadata.run_started_at", run["started_at"]),
        _attr("langfuse.trace.metadata.run_ended_at", run["ended_at"]),
        _attr("langfuse.trace.metadata.cycle_time_minutes", float(run["cycle_minutes"])),
        _attr("langfuse.trace.metadata.role_count", len(roles)),
        _attr("langfuse.trace.metadata.roles", _json_text([role["role"] for role in roles])),
        _attr("langfuse.trace.metadata.model_summary", _json_text({role["role"]: role["model"] for role in roles})),
        _attr("langfuse.trace.metadata.tokens_input", total_input),
        _attr("langfuse.trace.metadata.tokens_output", total_output),
        _attr("langfuse.trace.metadata.tokens_total", total_tokens),
        _attr("langfuse.trace.metadata.cost_usd", total_cost),
        _attr("langfuse.trace.metadata.checks_total", len(checks)),
        _attr("langfuse.trace.metadata.checks_passed", counts["PASS"]),
        _attr("langfuse.trace.metadata.checks_failed", counts["FAIL"]),
        _attr("langfuse.trace.metadata.checks_skipped", counts["SKIPPED"]),
        _attr("langfuse.trace.metadata.checks_not_run", counts["NOT RUN"]),
        _attr("langfuse.trace.metadata.checks", _json_text(checks)),
        _attr("langfuse.trace.metadata.merge_authorized", merge["authorized"]),
        _attr("langfuse.trace.metadata.merge_performed", merge["performed"]),
        _attr("langfuse.trace.metadata.merge_commit", merge.get("commit") or "none"),
        _attr("langfuse.trace.metadata.caught_by", caught_roles),
        _attr("langfuse.trace.metadata.caught_by_details", _json_text(caught)),
    ]
    return attrs


def _role_attributes(record: dict[str, Any], role: dict[str, Any], index: int) -> list[dict[str, Any]]:
    trace_id = _trace_id(record["run_id"])
    status = role.get("status", record["run"]["status"])
    tokens = role["tokens"]
    return _trace_attributes(record) + [
        _attr("langfuse.observation.type", "generation"),
        _attr("langfuse.observation.level", "DEFAULT" if status == "done" else "ERROR"),
        _attr("langfuse.observation.model.name", role["model"]),
        _attr("langfuse.observation.usage_details", _json_text({
            "input": tokens["input"],
            "output": tokens["output"],
            "total": tokens["total"],
        })),
        _attr("langfuse.observation.cost_details", _json_text({"total": float(role["cost_usd"])})),
        _attr("langfuse.observation.metadata.role", role["role"]),
        _attr("langfuse.observation.metadata.model", role["model"]),
        _attr("langfuse.observation.metadata.status", status),
        _attr("langfuse.observation.metadata.tokens_total", tokens["total"]),
        _attr("langfuse.observation.metadata.cost_usd", float(role["cost_usd"])),
    ]


def build_otlp_payload(record: dict[str, Any]) -> dict[str, Any]:
    """Validate a record and build a metadata-only OTLP/HTTP JSON trace payload."""
    validate_record(record)
    trace_id = _trace_id(record["run_id"])
    root_span_id = _span_id(trace_id, "root")
    run = record["run"]
    start = _timestamp(run["started_at"], "run.started_at")
    end = _timestamp(run["ended_at"], "run.ended_at")
    root_start, root_end = _nanos(start), _nanos(end)
    root_status = 1 if run["status"] == "done" else 2
    root_attrs = _trace_attributes(record) + [
        _attr("langfuse.observation.type", "span"),
        _attr("langfuse.observation.metadata.run_id", record["run_id"]),
        _attr("langfuse.observation.metadata.cycle_time_minutes", float(run["cycle_minutes"])),
        _attr("langfuse.observation.metadata.merge_performed", record["merge"]["performed"]),
    ]
    spans = [{
        "traceId": trace_id,
        "spanId": root_span_id,
        "name": "delivery.run",
        "kind": 1,
        "startTimeUnixNano": root_start,
        "endTimeUnixNano": root_end,
        "attributes": root_attrs,
        "status": {"code": root_status},
    }]
    for index, role in enumerate(record["roles"]):
        role_start = _timestamp(role.get("started_at", run["started_at"]), f"roles[{index}].started_at")
        role_end = _timestamp(role.get("ended_at", run["ended_at"]), f"roles[{index}].ended_at")
        if role_end < role_start:
            raise SchemaError(f"roles[{index}].ended_at: must not be before started_at")
        spans.append({
            "traceId": trace_id,
            "spanId": _span_id(trace_id, f"role:{index}:{role['role']}"),
            "parentSpanId": root_span_id,
            "name": f"role.{role['role']}",
            "kind": 1,
            "startTimeUnixNano": _nanos(role_start),
            "endTimeUnixNano": _nanos(role_end),
            "attributes": _role_attributes(record, role, index),
            "status": {"code": 1 if role.get("status", run["status"]) == "done" else 2},
        })
    return {
        "resourceSpans": [{
            "resource": {
                "attributes": [
                    _attr("service.name", "delivery-pipeline"),
                    _attr("telemetry.sdk.name", "delivery-trace"),
                    _attr("telemetry.sdk.language", "python"),
                    _attr("telemetry.sdk.version", SCHEMA_VERSION),
                ]
            },
            "scopeSpans": [{
                "scope": {"name": "delivery-trace", "version": SCHEMA_VERSION},
                "spans": spans,
            }],
        }]
    }


def _env(env: dict[str, str] | None) -> dict[str, str]:
    return {str(k): str(v) for k, v in (os.environ if env is None else env).items()}


def _truthy(value: str | None) -> bool:
    return str(value or "").strip().lower() in {"1", "true", "yes", "on"}


def _endpoint(base_url: str) -> str:
    base = base_url.rstrip("/")
    if base.endswith("/api/public/otel/v1/traces"):
        return base
    if base.endswith("/api/public/otel"):
        return f"{base}/v1/traces"
    return f"{base}/api/public/otel/v1/traces"


def live_config(env: dict[str, str] | None = None) -> dict[str, str]:
    values = _env(env)
    secret = values.get("LANGFUSE_SECRET_KEY", "").strip()
    project = (values.get("LANGFUSE_PROJECT_ID") or values.get("LANGFUSE_PUBLIC_KEY") or "").strip()
    missing = []
    if not secret:
        missing.append("LANGFUSE_SECRET_KEY")
    if not project:
        missing.append("LANGFUSE_PROJECT_ID (or LANGFUSE_PUBLIC_KEY)")
    if missing:
        raise ConfigurationError(
            "live send is locked until secure environment keys are provided: missing " + ", ".join(missing)
        )
    base = values.get("LANGFUSE_BASE_URL", DEFAULT_BASE_URL).strip() or DEFAULT_BASE_URL
    return {"url": _endpoint(base), "secret": secret, "project": project}


def send_live(
    payload: dict[str, Any],
    env: dict[str, str] | None = None,
    *,
    opener: Callable[..., Any] = urllib.request.urlopen,
    timeout: float = 10.0,
) -> dict[str, Any]:
    config = live_config(env)
    body = json.dumps(payload, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    request = urllib.request.Request(
        config["url"],
        data=body,
        method="POST",
        headers={
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Authorization": f"Bearer {config['secret']}",
            "langfuse-project-id": config["project"],
            "x-langfuse-ingestion-version": OTEL_INGESTION_VERSION,
        },
    )
    try:
        with opener(request, timeout=timeout) as response:
            status = getattr(response, "status", None)
            if status is None:
                status = response.getcode()
            raw = response.read()
        if status != 200:
            raise TraceSendError(f"Langfuse OTLP send failed with HTTP {status}")
        try:
            parsed = json.loads(raw.decode("utf-8")) if raw else {}
        except (UnicodeDecodeError, json.JSONDecodeError):
            parsed = {}
        partial = parsed.get("partialSuccess") if isinstance(parsed, dict) else None
        if isinstance(partial, dict) and (partial.get("rejectedSpans") or partial.get("errorMessage")):
            raise TraceSendError("Langfuse returned a partial-success response")
        return {"http_status": status, "response": parsed}
    except urllib.error.HTTPError as exc:
        raise TraceSendError(f"Langfuse OTLP send failed with HTTP {exc.code}") from exc
    except urllib.error.URLError as exc:
        raise TraceSendError("Langfuse OTLP send failed: network error") from exc


def emit_trace(
    record: dict[str, Any],
    *,
    mode: str = "dry-run",
    env: dict[str, str] | None = None,
    opener: Callable[..., Any] = urllib.request.urlopen,
    timeout: float = 10.0,
) -> dict[str, Any]:
    """Validate and emit a trace. Default is local dry-run; live requires keys."""
    validate_record(record)
    values = _env(env)
    if _truthy(values.get("DELIVERY_TRACE_OPT_OUT")):
        return {"status": "skipped-opt-out", "payload": None}
    payload = build_otlp_payload(record)
    if mode == "dry-run":
        return {"status": "dry-run", "payload": payload, "estimated_units": estimate_units(record)}
    if mode != "live":
        raise ValueError("mode must be 'dry-run' or 'live'")
    live_config(values)
    if values.get("LANGFUSE_USER_COUNT", "").strip():
        try:
            user_count = int(values["LANGFUSE_USER_COUNT"])
        except ValueError as exc:
            raise UsageGuardError("LANGFUSE_USER_COUNT must be an integer") from exc
        validate_user_count(user_count)
    usage_file = default_usage_file(values)
    usage = ensure_within_usage(record, usage_file)
    result = send_live(payload, values, opener=opener, timeout=timeout)
    recorded = record_usage(record, usage_file)
    return {"status": "sent", "payload": payload, "usage": usage, "usage_recorded": recorded, **result}
