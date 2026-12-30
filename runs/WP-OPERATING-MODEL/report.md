run: WP-OPERATING-MODEL
result: done
base: 387b3c058a6174c2db001848019060f69cc47b35
merged: see runs/status.csv
decisions applied: DEC-037
changed:
  AGENTS.md
  DeliveryGuide/data/source/decisions.csv
  DeliveryGuide/data/delivery-guide-data.json
  DeliveryGuide/data/delivery-guide-data.js
  DeliveryGuide/delivery-guide.md
  DeliveryTemplate/README.md
  DeliveryTemplate/operating-model.md
  DeliveryTemplate/brief-template.yaml
  DeliveryTemplate/raid/raid-open.csv
  DeliveryTemplate/raid/raid-closed.csv
  raid/open.csv
  raid/closed.csv
  runs/WP-OPERATING-MODEL/brief.yaml
  runs/WP-OPERATING-MODEL/brief-addendum-1.yaml
  runs/WP-OPERATING-MODEL/report.md
counts: decisions 36 -> 37
checks:
  check_brief.py on the brief: exit 0
  check_brief.py on brief-template.yaml: exit 1; flags DEC-000 as not recorded and Accepted decisions DEC-020 through DEC-037 as not cited
  validate_guide.py: PASS
  check_template.py default: PASS
  check_template.py --reference ../DeliveryGuide: PASS
  check_repo_files.py: PASS (410 files)
  page gate: PASS 30 checks
  names, local paths and Unicode dash grep: none
skipped or proposed: brief-template.yaml DEC-000 is a placeholder by design and is reported by check_brief.py
stopped on: none
mirror: runs/WP-OPERATING-MODEL/
