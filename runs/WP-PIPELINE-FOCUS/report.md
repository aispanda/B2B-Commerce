run: WP-PIPELINE-FOCUS
result: done
base: dc23b17fda7fa473f10635e45146e3b7f0bac2bf
merged: pull request 25
decisions applied: DEC-031, DEC-034, DEC-035, DEC-036, DEC-038, DEC-039
changed:
  DeliveryTemplate/README.md
  DeliveryTemplate/brief-review-checklist.md
  DeliveryTemplate/brief-template.yaml
  DeliveryTemplate/check_brief.py
  DeliveryTemplate/check_template.py
  DeliveryTemplate/examples/brief-check/negative/brief.yaml
  DeliveryTemplate/examples/brief-check/positive/brief.yaml
  DeliveryTemplate/handover-template.md
  DeliveryTemplate/operating-model.md
  DeliveryTemplate/run-report-template.md
  STATE.md
  runs/README.md
  runs/status.csv
  runs/WP-PIPELINE-FOCUS/brief.yaml
  runs/WP-PIPELINE-FOCUS/report.md
  tools/generate_state.py
  tools/proof-gate/README.md
  tools/proof-gate/fixtures/bad-brief/brief.yaml
  tools/proof-gate/fixtures/brief-missing-fields/brief.yaml
  tools/proof-gate/fixtures/brief-missing-fields/decisions.csv
  tools/proof-gate/fixtures/brief-missing-fields/since.txt
  tools/proof-gate/known_privacy_mentions.txt
  tools/proof_gate.py
  tools/status_cycle.py
counts: required brief fields added 9; status columns added 3; privacy baseline entries 89 (65 owner-name, 24 removed-path); new failing fixtures 3
checks:
  proof_gate.py --self-test: PASS (missing brief fields, owner-name leak, removed-path leak and status cycle tests)
  proof_gate.py --since 2026-12-30 --base origin/main: PASS (21 changed files privacy scan, brief checklist, status cycle freshness)
  proof_gate.py --since 2026-12-30: PASS (459 tracked files privacy scan)
  status_cycle.py --self-test: PASS (30.0 minute cycle and stale post-merge detection)
  status_cycle.py --check --freshness: PASS (9 rows)
  check_brief.py on the run brief and positive/negative examples: PASS
  validate_guide.py: PASS
  check_template.py default and --reference ../DeliveryGuide: PASS
  check_repo_files.py: PASS (459 files)
  page gate: PASS 38 checks
skipped or proposed: none
stopped on: none
mirror: runs/WP-PIPELINE-FOCUS/

Proof: PR https://github.com/aispanda/B2B-Commerce/pull/25; one active work package rule, complete brief checklist, changed-file privacy scan with hashed baseline, brief-to-merge cycle time, post-merge freshness script/rule and fixed handover template are in place; caught_by: none (all gates passed).
