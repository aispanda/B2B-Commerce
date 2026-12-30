run: WP-PROOF-GATE-FIXES
result: done
base: 978996941ada67fe987e2d88ee76c8bf1aa1e33b
merged: pull request 20
decisions applied: DEC-031, DEC-036, DEC-038, DEC-039
changed:
  .github/workflows/proof-gate.yml
  DeliveryGuide/data/delivery-guide-data.js
  DeliveryGuide/data/delivery-guide-data.json
  DeliveryGuide/data/source/ui-copy.csv
  DeliveryGuide/guide.js
  DeliveryGuide/index.html
  runs/WP-PROOF-GATE-FIXES/brief.yaml
  runs/WP-PROOF-GATE-FIXES/report.md
  tools/generate_state.py
  tools/page-gate/check_pages.mjs
  tools/proof-gate/README.md
  tools/proof-gate/known_build_spec_issues.txt
  tools/proof-gate/requirements.txt
  tools/proof_gate.py
counts: screens 30; known baseline 166 check_spec + 20 quote findings; self-test 8 cases
checks:
  proof_gate.py --self-test: PASS (5 seeded fixtures plus malformed-status, non-UTF-8 status and git-empty-error cases)
  proof_gate.py default: PASS
  proof_gate.py --base origin/main: PASS
  full build-spec scan against baseline: PASS (166 known check_spec, 20 known quote, 0 new)
  validate_guide.py: PASS
  check_template.py default: PASS
  check_template.py --reference ../DeliveryGuide: PASS
  check_repo_files.py: PASS (441 files)
  page gate: PASS 32 checks (15 views x 2 viewports + interactions + mobile menu)
  PyYAML 6.0.5 upgrade: PASS, CVE-2026-142207 fixed
  all required PR #20 checks: PASS, no bypass
skipped or proposed: none; legacy build-spec and quote debt is tracked in the baseline, not blocking new work.
stopped on: none
mirror: runs/WP-PROOF-GATE-FIXES/

Advisory: PyYAML 6.0.2 is affected by CVE-2026-142207 (CPU denial of service through base-60 integer construction; affects through 6.0.4; fixed in 6.0.5). The pin was upgraded to 6.0.5 in tools/proof-gate/requirements.txt and the proof-gate workflow; all checks pass with 6.0.5.

Screens tab: DeliveryGuide/index.html now links #/screens in the top navigation. guide.js lists all 30 external screens; every screen links to #/screens/<id>, spec screens open their detail page and no-spec screens show the gap banner. Stage screen tables are unchanged. The page gate covers the list, SCR-015 detail and SCR-001 gap banner.

Proof gate fixes: ACMR diff filter covers renames; full check_spec and quote scans run on source/acceptance/decision changes and compare against known_build_spec_issues.txt; brief cutoff comes from the brief commit date (override --since); stopped runs are excluded; malformed/non-UTF-8 status and empty git errors produce findings; bad-brief asserts decision_not_cited; a missing bad-csv fixture fails the self-test.

Retro:
- Review found concrete gate gaps; fixing them with baseline tracking keeps legacy debt visible.
- Renamed files and source changes now enter the gate through ACMR and dependency triggers.
- Fixed per-run brief dates prevent midnight-related failures from changing.
- PyYAML advisory checked and upgraded safely to 6.0.5.
- Screens tab reuses existing tables and adds explicit page-gate coverage.
