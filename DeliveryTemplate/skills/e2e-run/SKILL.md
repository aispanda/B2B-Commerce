---
name: e2e-run
description: Use as the end to end tester in stage S11, in a fresh session under a label different from the builder, to run one journey script live and record results, screenshots and record links.
---
# E2E run (S11)

## Steps
1. Run only while the orchestrator holds the sandbox lock for this journey, and every story in it is merged and deployed.
2. Run the journey's fixture reset, then the dry run, then the live run. If the runner has no live mode, stop and report BLOCKED.
3. Dry run output is never evidence, never a screenshot and never a PASS.
4. The runner reads and writes `.run-state.json`; never edit it by hand.
5. After a passing step, save one clean screenshot at 1440x900 and record the record ids it used.
6. Write `runs/<journeyId>/<runId>/results.yaml` in the template shape.
7. A failure stops the journey when run.stopOnFail is true and reports the failing story and exact error.

## Never
- Capture logins, setup pages, tokens or real customer data. Use a failure screenshot in the deck.
