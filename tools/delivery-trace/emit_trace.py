#!/usr/bin/env python3
"""CLI for the metadata-only delivery trace emitter.

Examples:
  python3 tools/delivery-trace/emit_trace.py --input tools/delivery-trace/examples/sample-run.json
  python3 tools/delivery-trace/emit_trace.py --input trace.json --out /tmp/otlp.json
  python3 tools/delivery-trace/emit_trace.py --input trace.json --live
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from delivery_trace import (  # noqa: E402
    ConfigurationError,
    SchemaError,
    TraceSendError,
    UsageGuardError,
    emit_trace,
    validate_record,
)


def read_record(path: str) -> dict:
    if path == "-":
        raw = sys.stdin.read()
    else:
        raw = Path(path).read_text(encoding="utf-8")
    data = json.loads(raw)
    return validate_record(data)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Emit metadata-only delivery run traces to Langfuse OTLP or local dry-run.")
    parser.add_argument("--input", default="-", help="Path to trace metadata JSON, or - for stdin.")
    parser.add_argument("--out", help="Write OTLP JSON payload to this path (dry-run output).")
    parser.add_argument("--live", action="store_true", help="Send to Langfuse OTLP; requires secure environment keys.")
    parser.add_argument("--timeout", type=float, default=10.0, help="Live HTTP timeout in seconds.")
    args = parser.parse_args(argv)

    try:
        record = read_record(args.input)
    except (OSError, json.JSONDecodeError, SchemaError) as exc:
        print(f"TRACE_INVALID {exc}", file=sys.stderr)
        return 2

    try:
        result = emit_trace(record, mode="live" if args.live else "dry-run", env=os.environ, timeout=args.timeout)
    except ConfigurationError as exc:
        print(f"CONFIG_ERROR {exc}", file=sys.stderr)
        return 2
    except UsageGuardError as exc:
        print(f"USAGE_GUARD {exc}", file=sys.stderr)
        return 4
    except TraceSendError as exc:
        print(f"SEND_ERROR {exc}", file=sys.stderr)
        return 3

    if result["status"] == "skipped-opt-out":
        print(json.dumps({"status": "skipped-opt-out"}))
        return 0

    if args.out:
        Path(args.out).write_text(json.dumps(result["payload"], indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    if result["status"] == "dry-run":
        if not args.out:
            print(json.dumps(result["payload"], indent=2, ensure_ascii=False))
        else:
            print(json.dumps({
                "status": "dry-run",
                "out": args.out,
                "spans": span_count(result["payload"]),
                "estimated_units": result["estimated_units"],
            }))
        return 0

    usage = result["usage"]
    if usage["warning"]:
        print(
            f"USAGE_WARNING Hobby projected {usage['projected_units']} / {usage['limit_units']} units this month "
            "(80% threshold reached; hard stop at 50,000)",
            file=sys.stderr,
        )
    print(json.dumps({
        "status": "sent",
        "http_status": result["http_status"],
        "spans": span_count(result["payload"]),
        "usage": usage,
    }))
    return 0


def span_count(payload: dict) -> int:
    return sum(len(scope.get("spans", [])) for resource in payload.get("resourceSpans", []) for scope in resource.get("scopeSpans", []))


if __name__ == "__main__":
    raise SystemExit(main())
