import copy
import json
import sys
import tempfile
import unittest
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import delivery_trace as dt  # noqa: E402
import usage_guard as ug  # noqa: E402


class DeliveryTraceTests(unittest.TestCase):
    def setUp(self):
        self.sample = json.loads((Path(__file__).resolve().parent / "examples/sample-run.json").read_text(encoding="utf-8"))
        self.payload = dt.build_otlp_payload(self.sample)
        self.spans = self.payload["resourceSpans"][0]["scopeSpans"][0]["spans"]
        self.attrs = lambda span: {item["key"]: item["value"] for item in span["attributes"]}

    def test_sample_validates_and_builds_metadata_only_otlp_trace(self):
        self.assertEqual(len(self.spans), 5)
        root, roles = self.spans[0], self.spans[1:]
        self.assertEqual(root["name"], "delivery.run")
        self.assertEqual(len(root["traceId"]), 32)
        self.assertEqual(len(root["spanId"]), 16)
        self.assertNotIn("parentSpanId", root)
        self.assertIsInstance(root["startTimeUnixNano"], str)
        self.assertEqual(root["kind"], 1)
        self.assertEqual(root["status"], {"code": 1})
        self.assertEqual(len({s["spanId"] for s in self.spans}), 5)
        for span in roles:
            self.assertEqual(span["parentSpanId"], root["spanId"])
            self.assertEqual(span["traceId"], root["traceId"])
            attrs = self.attrs(span)
            self.assertEqual(attrs["langfuse.observation.type"]["stringValue"], "generation")
            self.assertIn("langfuse.observation.model.name", attrs)
            self.assertIn("langfuse.observation.usage_details", attrs)
            self.assertIn("langfuse.observation.cost_details", attrs)

    def test_required_fields_map_to_trace_metadata_every_span(self):
        required_keys = {
            "schema_version", "run_id", "brief_id", "brief_subject", "brief_priority", "run_status",
            "cycle_time_minutes", "role_count", "roles", "model_summary", "tokens_input", "tokens_output",
            "tokens_total", "cost_usd", "checks_total", "checks_passed", "checks_failed", "checks_skipped",
            "checks_not_run", "checks", "merge_authorized", "merge_performed", "merge_commit",
            "caught_by", "caught_by_details",
        }
        for span in self.spans:
            attrs = self.attrs(span)
            for key in required_keys:
                self.assertIn(f"langfuse.trace.metadata.{key}", attrs, f"{span['name']} missing {key}")
            self.assertEqual(attrs["langfuse.trace.name"]["stringValue"], "delivery.run")
            self.assertEqual(attrs["langfuse.session.id"]["stringValue"], "WP-SAMPLE-OBSERVABILITY")
        root_attrs = self.attrs(self.spans[0])
        self.assertEqual(root_attrs["langfuse.trace.metadata.cycle_time_minutes"]["doubleValue"], 12.5)
        self.assertEqual(root_attrs["langfuse.trace.metadata.tokens_total"]["intValue"], "11400")
        self.assertEqual(root_attrs["langfuse.trace.metadata.checks_total"]["intValue"], "4")
        self.assertEqual(root_attrs["langfuse.trace.metadata.checks_failed"]["intValue"], "0")
        self.assertEqual(root_attrs["langfuse.trace.metadata.merge_commit"]["stringValue"], self.sample["merge"]["commit"])
        self.assertEqual(root_attrs["langfuse.trace.metadata.caught_by"]["stringValue"], "quality_engineer")
        role_names = [s["name"] for s in self.spans[1:]]
        self.assertEqual(role_names, ["role.coordinator", "role.primary_implementer", "role.quality_engineer", "role.frontier_review"])
        role_usage = self.attrs(self.spans[2])["langfuse.observation.usage_details"]["stringValue"]
        self.assertEqual(json.loads(role_usage), {"input": 4800, "output": 1800, "total": 6600})
        self.assertEqual(json.loads(self.attrs(self.spans[2])["langfuse.observation.cost_details"]["stringValue"]), {"total": 0.0185})

    def test_unknown_or_private_fields_are_rejected(self):
        bad = copy.deepcopy(self.sample)
        bad["prompt"] = "do not store this"
        with self.assertRaises(dt.SchemaError) as ctx:
            dt.validate_record(bad)
        self.assertIn("unknown field", str(ctx.exception))
        bad_role = copy.deepcopy(self.sample)
        bad_role["roles"][0]["output"] = "private response"
        with self.assertRaises(dt.SchemaError):
            dt.validate_record(bad_role)
        bad_check = copy.deepcopy(self.sample)
        bad_check["caught_by"][0]["transcript"] = "private transcript"
        with self.assertRaises(dt.SchemaError):
            dt.validate_record(bad_check)

    def test_schema_rejects_invalid_roles_checks_merge_and_lengths(self):
        bad = copy.deepcopy(self.sample)
        bad["roles"][0]["role"] = "builder"
        with self.assertRaises(dt.SchemaError):
            dt.validate_record(bad)
        bad = copy.deepcopy(self.sample)
        bad["checks"][0]["status"] = "UNKNOWN"
        with self.assertRaises(dt.SchemaError):
            dt.validate_record(bad)
        bad = copy.deepcopy(self.sample)
        bad["merge"] = {"authorized": True, "performed": True, "commit": None}
        with self.assertRaises(dt.SchemaError):
            dt.validate_record(bad)
        bad = copy.deepcopy(self.sample)
        bad["brief"]["subject"] = "x" * 201
        with self.assertRaises(dt.SchemaError):
            dt.validate_record(bad)
        bad = copy.deepcopy(self.sample)
        bad["roles"][0]["cost_usd"] = -1
        with self.assertRaises(dt.SchemaError):
            dt.validate_record(bad)

    def test_dry_run_is_deterministic_and_never_calls_network(self):
        def fail(*args, **kwargs):
            raise AssertionError("network called during dry-run")
        first = dt.emit_trace(self.sample, mode="dry-run", env={}, opener=fail)
        second = dt.emit_trace(self.sample, mode="dry-run", env={}, opener=fail)
        self.assertEqual(first["status"], "dry-run")
        self.assertEqual(first["payload"], second["payload"])
        self.assertEqual(first["estimated_units"], 6)
        self.assertEqual(first["payload"]["resourceSpans"][0]["scopeSpans"][0]["spans"][0]["traceId"], dt._trace_id(self.sample["run_id"]))

    def test_opt_out_skips_both_modes(self):
        result = dt.emit_trace(self.sample, mode="live", env={"DELIVERY_TRACE_OPT_OUT": "1"})
        self.assertEqual(result, {"status": "skipped-opt-out", "payload": None})

    def test_live_requires_secure_keys_and_does_not_leak_secret_in_error(self):
        with self.assertRaises(dt.ConfigurationError):
            dt.send_live(self.payload, env={})
        with self.assertRaises(dt.ConfigurationError):
            dt.emit_trace(self.sample, mode="live", env={"LANGFUSE_SECRET_KEY": "secret-only"})

    def test_live_send_builds_otel_request_and_headers(self):
        captured = {}

        class Response:
            status = 200
            def __enter__(self): return self
            def __exit__(self, *args): return False
            def read(self): return b'{"partialSuccess":{}}'

        def fake_opener(request, timeout=0):
            captured["url"] = request.full_url
            captured["headers"] = {k.lower(): v for k, v in request.header_items()}
            captured["body"] = json.loads(request.data.decode("utf-8"))
            captured["timeout"] = timeout
            return Response()

        with tempfile.TemporaryDirectory() as tmp:
            env = {
                "LANGFUSE_SECRET_KEY": "secret-test",
                "LANGFUSE_PROJECT_ID": "project-test",
                "LANGFUSE_BASE_URL": "https://us.cloud.langfuse.com/",
                "DELIVERY_TRACE_USAGE_FILE": str(Path(tmp) / "usage.json"),
                "LANGFUSE_USER_COUNT": "2",
            }
            result = dt.emit_trace(self.sample, mode="live", env=env, opener=fake_opener, timeout=7)
            self.assertEqual(result["status"], "sent")
            self.assertEqual(result["http_status"], 200)
            self.assertEqual(result["usage"]["estimated_units"], 6)
            self.assertEqual(result["usage_recorded"]["units"], 6)
            self.assertTrue((Path(tmp) / "usage.json").is_file())
        self.assertEqual(captured["url"], "https://us.cloud.langfuse.com/api/public/otel/v1/traces")
        self.assertEqual(captured["headers"]["content-type"], "application/json")
        self.assertEqual(captured["headers"]["authorization"], "Bearer secret-test")
        self.assertEqual(captured["headers"]["langfuse-project-id"], "project-test")
        self.assertEqual(captured["headers"]["x-langfuse-ingestion-version"], "4")
        self.assertEqual(captured["timeout"], 7)
        self.assertEqual(captured["body"]["resourceSpans"][0]["scopeSpans"][0]["spans"][0]["name"], "delivery.run")

    def test_hobby_usage_guard_warns_at_40k_and_stops_over_50k(self):
        with tempfile.TemporaryDirectory() as tmp:
            usage_file = Path(tmp) / "usage.json"
            now = datetime(2026, 12, 31, tzinfo=timezone.utc)
            usage_file.write_text(json.dumps({"months": {"2026-12": {"units": 39995, "sends": 6665}}}), encoding="utf-8")
            warning = ug.ensure_within_usage(self.sample, usage_file, now)
            self.assertEqual(warning["projected_units"], 40001)
            self.assertTrue(warning["warning"])
            usage_file.write_text(json.dumps({"months": {"2026-12": {"units": 49995, "sends": 8332}}}), encoding="utf-8")
            with self.assertRaises(dt.UsageGuardError):
                ug.ensure_within_usage(self.sample, usage_file, now)
            self.assertEqual(ug.HOBBY_LIMITS["monthly_units"], 50000)
            self.assertEqual(ug.HOBBY_LIMITS["users"], 2)
            self.assertEqual(ug.HOBBY_LIMITS["data_access_days"], 30)

    def test_hobby_user_limit_and_feature_checklist(self):
        ug.validate_user_count(2)
        with self.assertRaises(ug.UsageGuardError):
            ug.validate_user_count(3)
        features = json.loads((Path(__file__).resolve().parent / "hobby-features.json").read_text(encoding="utf-8"))
        names = {item["feature"] for item in features["features"]}
        self.assertEqual(names, {
            "tracing", "prompt_management", "datasets", "experiments",
            "evaluations_scores", "dashboards_metrics", "mcp_api_sdk_access",
        })
        self.assertTrue(all(item["free_on_hobby"] for item in features["features"]))
        self.assertEqual(features["limits"]["monthly_units"], 50000)
        self.assertEqual(features["limits"]["users"], 2)
        self.assertEqual(features["limits"]["data_access_days"], 30)
        self.assertEqual(features["limits"]["warning_units"], 40000)

    def test_live_send_rejects_partial_success_and_hides_http_body(self):
        class Response:
            status = 200
            def __enter__(self): return self
            def __exit__(self, *args): return False
            def read(self): return b'{"partialSuccess":{"rejectedSpans":"1","errorMessage":"bad"}}'
        with self.assertRaises(dt.TraceSendError):
            dt.send_live(self.payload, env={"LANGFUSE_SECRET_KEY": "s", "LANGFUSE_PROJECT_ID": "p"}, opener=lambda *a, **k: Response())

        def http_error(*args, **kwargs):
            raise dt.urllib.error.HTTPError("https://cloud.langfuse.com/api/public/otel/v1/traces", 401, "unauthorized", {}, None)
        with self.assertRaises(dt.TraceSendError) as ctx:
            dt.send_live(self.payload, env={"LANGFUSE_SECRET_KEY": "super-secret", "LANGFUSE_PROJECT_ID": "p"}, opener=http_error)
        self.assertNotIn("super-secret", str(ctx.exception))


if __name__ == "__main__":
    unittest.main()
