run: WP-VISIBILITY-REGISTERS
result: done
base: 61c0861d4cadfe3c3eaa6b038e0be36139fef0d8
merged: pull request 21
decisions applied: DEC-031, DEC-036, DEC-039
changed:
  DeliveryGuide/data/SCHEMA.md
  DeliveryGuide/data/delivery-guide-data.js
  DeliveryGuide/data/delivery-guide-data.json
  DeliveryGuide/data/source/ui-copy.csv
  DeliveryGuide/export_delivery_guide.py
  DeliveryGuide/guide.js
  DeliveryGuide/index.html
  DeliveryGuide/validate_guide.py
  STATE.md
  runs/status.csv
  runs/WP-VISIBILITY-REGISTERS/brief.yaml
  runs/WP-VISIBILITY-REGISTERS/report.md
  tools/check_register_visibility.py
  tools/page-gate/check_pages.mjs
  tools/proof-gate/README.md
  tools/proof_gate.py
counts: screens 30; screenStates 6; components 14; dataPoints 22; page gate views 18 (38 checks)
checks:
  proof_gate.py --self-test: PASS
  proof_gate.py --since 2026-12-30: PASS (includes register visibility)
  check_register_visibility.py: PASS (complete, partial and missing register fixtures)
  validate_guide.py: PASS
  check_template.py default: PASS
  check_template.py --reference ../DeliveryGuide: PASS
  check_repo_files.py: PASS (444 files)
  page gate: PASS 38 checks (18 views x 2 viewports + interactions + mobile menu)
  names, local paths and Unicode dash grep: none
skipped or proposed: none
stopped on: none
mirror: runs/WP-VISIBILITY-REGISTERS/

Proof: PR https://github.com/aispanda/B2B-Commerce/pull/21; visible rows: screen states 6, components 14, data points 22; caught_by: none (all gates passed). No source, quote, story or design inputs were changed.
