run: WP-PROOF-GATE
result: done
base: 978996941ada67fe987e2d88ee76c8bf1aa1e33b
merged: not merged; pull request 20 open for review
decisions applied: DEC-031, DEC-036, DEC-039
changed:
  .github/workflows/proof-gate.yml
  DeliveryGuide/data/delivery-guide-data.js
  DeliveryGuide/data/delivery-guide-data.json
  DeliveryGuide/data/source/ui-copy.csv
  DeliveryTemplate/operating-model.md
  STATE.md
  runs/status.csv
  runs/WP-PROOF-GATE/brief.yaml
  runs/WP-PROOF-GATE/report.md
  tools/generate_state.py
  tools/proof-gate/README.md
  tools/proof-gate/fixtures/bad-brief/brief.yaml
  tools/proof-gate/fixtures/bad-brief/decisions.csv
  tools/proof-gate/fixtures/bad-brief/expected-diagnostics.txt
  tools/proof-gate/fixtures/bad-brief/since.txt
  tools/proof-gate/fixtures/bad-csv/broken.csv
  tools/proof-gate/fixtures/bad-quote.yaml
  tools/proof-gate/fixtures/bad-spec.yaml
  tools/proof-gate/fixtures/missing-copy-key/acceptance-criteria.csv
  tools/proof-gate/fixtures/missing-copy-key/components.csv
  tools/proof-gate/fixtures/missing-copy-key/data-points.csv
  tools/proof-gate/fixtures/missing-copy-key/external-screens.csv
  tools/proof-gate/fixtures/missing-copy-key/screen-states.csv
  tools/proof-gate/fixtures/missing-copy-key/sources.csv
  tools/proof-gate/fixtures/missing-copy-key/stories.csv
  tools/proof-gate/fixtures/missing-copy-key/ui-copy.csv
  tools/proof_gate.py
counts: existing checkers wrapped 5; seeded failure fixtures 5; generated state sources 3 CSVs
checks:
  proof_gate.py --self-test: PASS (5 seeded failures caught)
  proof_gate.py --since 2026-12-30: PASS
  validate_guide.py: PASS
  check_template.py default: PASS
  check_template.py --reference ../DeliveryGuide: PASS
  check_repo_files.py: PASS (437 files)
  page gate: PASS 30 checks
  PR #20 checks: PASS; proof-gate is required in the main ruleset with no bypass
  names, local paths and Unicode dash grep: none
skipped or proposed: full-repo check_spec still has 52/57 pre-existing missing_source_quotes errors on main; the gate checks changed specs and seeded fixtures instead.
stopped on: none
mirror: runs/WP-PROOF-GATE/

Generated state: STATE.md is derived from runs/status.csv, DeliveryGuide/data/source/decisions.csv and raid/open.csv; `tools/generate_state.py --check` is part of the gate. A malformed existing `ui-copy.csv` row was quoted and regenerated through the guide exporter so strict CSV parsing passes.

Retro:
- Existing checkers covered most proof rules; the new wrapper is small and zero-token.
- Strict CSV parsing surfaced an existing malformed `ui-copy.csv` row; fixed by quoting and regenerating.
- Changed-spec targeting avoids blocking on 52 pre-existing build-spec source-quote errors.
- Seeded fixtures prove all five checkers reject their intended faults.
- Workflow and ruleset must keep `proof-gate` required; review and merge remain with the coordinator.
