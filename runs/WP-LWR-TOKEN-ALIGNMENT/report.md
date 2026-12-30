run: WP-LWR-TOKEN-ALIGNMENT
result: done
base: 933b56587fb8bdea93a140c6df787d9940b87960
merged: pull request 30 (B2B) ; preview pull request 9
decisions applied: owner words 2026-12-30 brand/revise (switch to Salesforce standard/OOTB configurable look and feel; unknown standard values null)
inventory source: forcedotcom/commerce-on-lightning-components @ ba6209b2148c2904ea01340082ca8363609bbfc8
inventory summary: 37 hooks; T2 literal fallbacks 6; T3 variable dependencies 7; U unknown 24; T1 confirmed standard 0; T4 runtime 0
changed:
  DeliveryGuide/design/tokens.json
  DeliveryGuide/design/dxp-hook-inventory.json
  runs/status.csv
  STATE.md
  runs/WP-LWR-TOKEN-ALIGNMENT/brief.yaml
  runs/WP-LWR-TOKEN-ALIGNMENT/report.md
checks:
  full clone check: PASS (is-shallow=false)
  proof_gate.py --self-test: PASS
  proof_gate.py --base origin/main: PASS
  validate_guide.py: PASS
  check_screens.py examples and DeliveryGuide publish: PASS
  check_template.py default and --reference DeliveryGuide: PASS
  check_agents.py: PASS
  check_repo_files.py: PASS
  check_brief.py: PASS
  no invented U hook value: PASS (all 24 U hooks standardValue/fallback/cssValue null; no preview emission)
  no green Salesforce brand standard: PASS (no green value mapped under dxpHooks.salesforce_standard or dxp-g-brand)
  preview npm test: PASS (9 generator/unit tests, 9 Playwright tests, axe 0; deterministic generation twice)
  preview scripted contrast/axe: PASS 96 checks; input/secondary borders 5.22:1, invalid border/ring 9.09:1, banner text 12.65:1, disabled secondary 2.22:1 documented WCAG-exempt exception
  live preview: PASS (7/7 stories show notice; computed T2 width 5.5rem; dxp-g-brand unset; preview fallback accent #3b4d61; live Pages workflow 52831306192 passed)
skipped or proposed: none; preview PR #9 merged and deployed
stopped on: none
mirror: runs/WP-LWR-TOKEN-ALIGNMENT/

Proof: B2B-Commerce PR https://github.com/aispanda/B2B-Commerce/pull/30 adds the 37-hook inventory with occurrences, tiers (6 T2 literal fallbacks, 7 T3 dependencies, 24 unknown U) and null standard values, and records the dxp mapping and three layers (salesforce_standard, abcmed_brand, preview_fallback) in tokens.json. Preview PR https://github.com/aispanda/abc-b2b-storefront-preview/pull/9 pins to merged B2B commit 0a9c5faa354be6647effdd48b9b53d9b005c0c4f, emits only T2 fallbacks and T3 dependencies, leaves U hooks unset, and labels explicit temporary preview fallback values. No green brand value is mapped as a Salesforce standard. caught_by: none; all gates passed.
