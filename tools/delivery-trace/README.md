# Delivery trace observability (Langfuse Hobby)

Metadata-only observability for delivery pipeline runs. The emitter builds a deterministic OTLP/HTTP JSON payload for the Langfuse OpenTelemetry endpoint, with local dry-run as the default. Live sends stay locked until the owner provides project keys through a secure environment.

No prompts, outputs, transcripts, private text, credentials or client data are accepted by the schema. Unknown fields are rejected, not silently forwarded.

## Files

| File | Purpose |
| --- | --- |
| `schema.json` | JSON Schema for one metadata-only run record |
| `delivery_trace.py` | Validator, OTLP payload builder, dry-run emitter and locked live sender |
| `emit_trace.py` | CLI (`--input`, `--out`, `--live`) |
| `usage_guard.py` | Hobby limits, conservative unit estimator, local monthly ledger, alert/hard stop |
| `hobby-features.json` | Hobby feature checklist, limits and paid-only exclusions (checked 2026-12-31) |
| `examples/sample-run.json` | Sample metadata-only run |
| `test_delivery_trace.py` | Unit tests, dry-run sample and mocked live-send checks |

## Event schema (v1.0)

One run record maps to one Langfuse trace with a root `delivery.run` span and one `role.<role>` generation span per role.

| Field | Required | Meaning |
| --- | --- | --- |
| `schema_version` | yes | `1.0` |
| `run_id` | yes | Work package/run identifier; also Langfuse session id |
| `brief.id`, `brief.subject`, `brief.priority` | yes | Brief reference metadata only, never prompt text |
| `run.started_at`, `run.ended_at`, `run.status`, `run.cycle_minutes` | yes | ISO 8601 timestamps with timezone, status and cycle time |
| `roles[]` | yes | One entry per role: `role`, `model`, `tokens{input,output,total}`, `cost_usd`, optional timestamps/status |
| `roles[].role` | yes | `coordinator`, `primary_implementer`, `quality_engineer`, `frontier_review` |
| `checks[]` | yes | `{name, status}` where status is `PASS`, `FAIL`, `SKIPPED` or `NOT RUN`; optional `count` |
| `merge` | yes | `authorized`, `performed`, optional `commit` (required when performed) |
| `caught_by[]` | yes | `{role, finding, phase}` metadata for issues caught before merge |

Metadata strings are single-line and length-capped. Extra keys such as `prompt`, `output`, `transcript`, `messages` or `secret` are rejected.

## Langfuse mapping

The emitter sends OTLP/HTTP JSON to `POST {LANGFUSE_BASE_URL}/api/public/otel/v1/traces` (default base `https://cloud.langfuse.com`). It sends the required headers:

- `Content-Type: application/json`
- `Authorization: Bearer <LANGFUSE_SECRET_KEY>`
- `langfuse-project-id: <LANGFUSE_PROJECT_ID or LANGFUSE_PUBLIC_KEY>`
- `x-langfuse-ingestion-version: 4`

Direct OTel ingestion without `x-langfuse-ingestion-version: 4` can be delayed; the legacy `/api/public/ingestion` write endpoint stops accepting non-score writes on 2026-11-16 and is not used.

Trace and observation mapping:

- Root `delivery.run` span: trace name `delivery.run`, session id `run_id`, release `delivery-trace@1.0`, tags `delivery`, run status, and merge/no-merge.
- Trace metadata: `schema_version`, `run_id`, `brief_id`, `brief_subject`, `brief_priority`, `run_status`, `run_started_at`, `run_ended_at`, `cycle_time_minutes`, `role_count`, `roles`, `model_summary`, aggregate `tokens_input`/`tokens_output`/`tokens_total`/`cost_usd`, `checks_total`/`checks_passed`/`checks_failed`/`checks_skipped`/`checks_not_run`/`checks`, `merge_authorized`/`merge_performed`/`merge_commit`, `caught_by` and `caught_by_details`.
- Role `role.<role>` generation spans: `langfuse.observation.model.name`, `usage_details` JSON (`input`, `output`, `total`), `cost_details` JSON (`total`), role/model/status/token/cost metadata, plus the trace metadata on every span so Langfuse filtering stays consistent.

## Hobby feature checklist

Source of truth: Langfuse pricing, billable units and OpenTelemetry docs checked 2026-12-31. See `hobby-features.json` for the machine-readable list.

Hobby is free (no credit card) and includes all platform features within limits: **50,000 billable units/month, 2 users, 30-day data access, 1,000 ingestion requests/min, 2 alerts, 1 annotation queue**.

| Feature | Hobby | Enable / use |
| --- | --- | --- |
| Tracing | Included | Send OTLP traces to `/api/public/otel/v1/traces`; traces/graphs/sessions/tokens/cost included |
| Prompt management | Included | Create/version prompts in the project; fetching unlimited |
| Datasets | Included | Create datasets and call Datasets API (100 req/min on Hobby) |
| Experiments | Included | Run SDK/UI experiments and inspect traces/scores |
| Evaluations and scores | Included | Custom scores and LLM-as-judge evaluators; 1 annotation queue |
| Dashboards and metrics | Included | Custom dashboards; Metrics API v2 100 req/day; add a billable-units alert |
| MCP / API / SDK access | Included | Use MCP, Public API, Metrics API v2, Python/JS SDKs with project keys in secure env only |

All requested features above are free on Hobby within those limits. Paid-only features outside scope: Core/Pro/Enterprise upgrades, Teams SSO/RBAC, Enterprise audit logs/SCIM/custom limits/BAA/HIPAA/private networking, and additional usage beyond Hobby.

### Usage guard

- Formula: `Units = Traces + Observations + Scores + Facet results`.
- Conservative estimate per delivered run: `2 + role_count` units = one trace + root observation + role observations. Scores/facets would add more and are not emitted by this tool.
- Warning: **40,000 units** (80% of Hobby). The CLI prints `USAGE_WARNING` and the guard returns `warning: true`; this is the threshold for the Langfuse project alert.
- Hard stop: **50,000 units**. Live emission refuses to send if the projected month total would exceed it.
- Local ledger: defaults to `$DELIVERY_TRACE_USAGE_FILE` when set, otherwise `~/.cache/delivery-trace/usage.json` (keep it outside the repo; no secrets in it). Only successful live sends are recorded.
- User limit: `LANGFUSE_USER_COUNT` is checked against the Hobby limit of 2 when supplied.
- Recommended Langfuse alert: project dashboard alert on `Billable Units > 40,000` in the current month window (Hobby allows 2 alerts).
- Data access: Hobby shows 30 days of history; older data is not accessible on Hobby.

## Setup (owner keys through secure environment only)

Do not put keys in the repo, Drive handover, chat, shell history or commits. Put them in a secure local environment/secret store, then export them for the process only:

```sh
# Example secure shell setup; never commit a .env file
set -a
. /path/to/private/langfuse.env
set +a

export LANGFUSE_SECRET_KEY="<from your Langfuse project settings>"
export LANGFUSE_PROJECT_ID="<project id or public key>"
export LANGFUSE_BASE_URL="https://cloud.langfuse.com"   # EU default; US https://us.cloud.langfuse.com; JP https://jp.cloud.langfuse.com
export DELIVERY_TRACE_USAGE_FILE="/path/to/private/delivery-trace-usage.json"
export LANGFUSE_USER_COUNT="2"
```

`LANGFUSE_PUBLIC_KEY` is accepted as a fallback for `LANGFUSE_PROJECT_ID`.

Privacy and opt-out:

- Send metadata only. Never include prompts, outputs, private content, credentials, customer data or secrets in the record.
- Default mode is local dry-run; no network call.
- `DELIVERY_TRACE_OPT_OUT=1` skips both dry-run and live emission.
- Live mode requires keys in environment and refuses safely when they are missing. Errors do not print secret values.
- Set `langfuse.trace.public` is never set; keep traces private.

## Commands

```sh
# Local dry-run: prints OTLP JSON, no network
python3 tools/delivery-trace/emit_trace.py --input tools/delivery-trace/examples/sample-run.json --out /tmp/langfuse-otlp.json

# Unit tests (dry-run, mocked live headers, schema privacy, usage guard, feature checklist)
python3 -m unittest discover -s tools/delivery-trace -p 'test_*.py'

# Live send: only after owner provides keys securely
python3 tools/delivery-trace/emit_trace.py --input /path/to/run-trace.json --live
```

Live verification is **NOT RUN** until owner-provided keys exist in the secure environment. The code path is covered with mocked tests and fails closed without keys.
