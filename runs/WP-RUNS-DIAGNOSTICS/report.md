run: WP-RUNS-DIAGNOSTICS
result: done
base: 125a128a1d49a5c32a26678745fde966548133f6
merged: see runs/status.csv
decisions applied: DEC-035, DEC-036
changed:
  DeliveryGuide/data/source/decisions.csv
  DeliveryGuide/data/delivery-guide-data.json
  DeliveryGuide/data/delivery-guide-data.js
  DeliveryGuide/delivery-guide.md
  DeliveryGuide/validate_guide.py
  DeliveryGuide/build-spec/check_spec.py
  DeliveryGuide/build-spec/verify_quotes.py
  DeliveryGuide/build-spec/examples/quotes/negative.expected.txt
  DeliveryTemplate/check_brief.py
  DeliveryTemplate/screen-spec/check_screens.py
  DeliveryTemplate/examples/brief-check/negative/expected-diagnostics.txt
  DeliveryTemplate/screen-spec/examples/negative/expected-diagnostics.txt
  DeliveryTemplate/run-report-template.md
  DeliveryTemplate/brief-review-checklist.md
  runs/README.md
  runs/WP-RUNS-DIAGNOSTICS/brief.yaml
  runs/WP-RUNS-DIAGNOSTICS/report.md
counts: decisions 34 -> 36
checks:
  check_brief.py: exit 0
  checker exit codes: unchanged (brief positive 0 negative 1; screens positive 0 negative 1; quotes positive 0 negative 1; check_spec errors 166)
  validate_guide.py: PASS
  check_template.py default: PASS
  check_template.py --reference ../DeliveryGuide: PASS
  check_repo_files.py: PASS
  page gate: PASS 30 checks
  banned-name and local-path grep: none
skipped or proposed: none
stopped on: none
mirror: runs/WP-RUNS-DIAGNOSTICS/
