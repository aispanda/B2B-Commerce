run: WP-RAID-COORDINATION
result: done
base: 3b128b7c010d2084a5ba8ba704a66260dac11db4
merged: pull request 19, pending merge
decisions applied: DEC-039
changed:
  DeliveryTemplate/operating-model.md
  raid/closed.csv
  runs/status.csv
  runs/WP-RAID-COORDINATION/brief.yaml
  runs/WP-RAID-COORDINATION/report.md
counts: closed RAID rows 0 -> 1
checks:
  check_brief.py: exit 0
  validate_guide.py: PASS
  raid/closed.csv: PASS, 1 data row and 10 columns
  check_template.py default: PASS
  check_template.py --reference ../DeliveryGuide: PASS
  check_repo_files.py: PASS
  page gate: PASS 30 checks
  names, local paths and Unicode dash grep: none
skipped or proposed: none
stopped on: none
mirror: runs/WP-RAID-COORDINATION/
