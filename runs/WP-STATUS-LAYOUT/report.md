run: WP-STATUS-LAYOUT
result: done
base: 33c9538a204ee8353dd81a3e3fd0fcbf3a7bdfb5
merged: pull request 18, pending merge
decisions applied: DEC-038, DEC-039
changed:
  DeliveryGuide/data/source/decisions.csv
  DeliveryGuide/data/delivery-guide-data.json
  DeliveryGuide/data/delivery-guide-data.js
  DeliveryGuide/delivery-guide.md
  DeliveryGuide/validate_guide.py
  DeliveryTemplate/operating-model.md
  DeliveryTemplate/run-report-template.md
  runs/README.md
  runs/status.csv
  runs/WP-RUNS-DIAGNOSTICS/report.md
  runs/WP-OPERATING-MODEL/report.md
  runs/WP-STATUS-LAYOUT/brief.yaml
  runs/WP-STATUS-LAYOUT/report.md
counts: decisions 37 -> 39
checks:
  check_brief.py: exit 0
  validate_guide.py: PASS
  check_template.py default: PASS
  check_template.py --reference ../DeliveryGuide: PASS
  check_repo_files.py: PASS
  page gate: PASS 30 checks
  names, local paths and Unicode dash grep: none
skipped or proposed: none
stopped on: none
mirror: runs/WP-STATUS-LAYOUT/
