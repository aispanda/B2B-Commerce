run: WP-RAID-PRIVATE
result: done
base: 68f5abbdef2092d06ee5893f8610dcea1f998604
merged: pull request 24
decisions applied: DEC-031, DEC-036, DEC-039
changed:
  DeliveryTemplate/check_raid.py
  DeliveryTemplate/operating-model.md
  DeliveryTemplate/raid/README.md
  DeliveryTemplate/raid/raid-closed.csv
  DeliveryTemplate/raid/raid-open.csv
  STATE.md
  raid/closed.csv (deleted)
  raid/open.csv (deleted)
  runs/status.csv
  runs/WP-RAID-PRIVATE/brief.yaml
  runs/WP-RAID-PRIVATE/report.md
  tools/generate_state.py
  tools/proof-gate/README.md
  tools/proof-gate/fixtures/raid-decision-needed/closed.csv
  tools/proof-gate/fixtures/raid-decision-needed/open.csv
  tools/proof-gate/fixtures/raid-missing-fields/closed.csv
  tools/proof-gate/fixtures/raid-missing-fields/open.csv
  tools/proof_gate.py
counts: public RAID CSV files 2 -> 0; private Drive RAID schema fields added 5; RAID fixture cases 2
checks:
  proof_gate.py --self-test: PASS (RAID fixtures fail on missing fields and invalid decisionNeeded)
  proof_gate.py --since 2026-12-30: PASS with no public RAID files
  check_raid.py on templates and downloaded private Drive copies: PASS
  validate_guide.py: PASS
  check_template.py default: PASS
  check_template.py --reference ../DeliveryGuide: PASS
  check_repo_files.py: PASS (451 files)
  page gate: PASS 38 checks
  owner-name scan in changed public files: none
  active public references expecting raid/open.csv or raid/closed.csv: none
skipped or proposed: none
stopped on: none
mirror: runs/WP-RAID-PRIVATE/

Proof: PR https://github.com/aispanda/B2B-Commerce/pull/24; both `raid/open.csv` and `raid/closed.csv` are deleted from the public tree. The private Google Drive RAID log remains the source and its schema was updated and validated; no RAID row details are included in this public report. Historical mentions remain in old run records, decision history, and git history and were not rewritten; they are reported separately to the coordinator. caught_by: none (all gates passed).
