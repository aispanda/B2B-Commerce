run: WP-GENERATOR-FIXES
result: done
base: 28dd0a47b1c6143bd5c12c71660f3e787dd45061
merged: pull request 26
decisions applied: DEC-030, DEC-034, DEC-036, DEC-039
changed:
  DeliveryGuide/data/source/data-points.csv
  DeliveryGuide/data/source/external-screens.csv
  DeliveryGuide/data/source/screen-states.csv
  DeliveryGuide/data/source/ui-copy.csv
  DeliveryGuide/data/delivery-guide-data.js
  DeliveryGuide/data/delivery-guide-data.json
  DeliveryTemplate/screen-spec/README.md
  DeliveryTemplate/screen-spec/check_screens.py
  STATE.md
  runs/status.csv
  runs/WP-GENERATOR-FIXES/brief.yaml
  runs/WP-GENERATOR-FIXES/report.md
counts: ui-copy keys +5; SCR-015 states 6 -> 7; data point acIds emptied with GAP: 1; generated screenStates 6 -> 7
checks:
  proof_gate.py --self-test: PASS
  proof_gate.py --since 2026-12-30 --base origin/main: PASS
  validate_guide.py: PASS
  check_screens.py examples: PASS
  check_screens.py DeliveryGuide: PASS
  check_template.py default and --reference ../DeliveryGuide: PASS
  check_repo_files.py: PASS (461 files)
  page gate: PASS 38 checks
skipped or proposed: none
stopped on: none
mirror: runs/WP-GENERATOR-FIXES/

Proof: PR https://github.com/aispanda/B2B-Commerce/pull/26; adds ui-copy labels and quantity rule placeholders, splits SCR-015 price-missing from not-found unavailable, records named gap for missing-price AC, and allows GAP: notes for empty data point acIds; unavailable message wording stays current pending owner decision. Playwright/axe proof is in the preview PR. caught_by: none (all gates passed).
