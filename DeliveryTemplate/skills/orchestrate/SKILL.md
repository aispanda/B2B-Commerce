---
name: orchestrate
description: Use as the orchestrator in stage S11 to run build, unit test, end to end test, deploy and the demo outline across roles, following build-spec/orchestration.yaml.
---
# Orchestrate (S11)

## Inputs
- `build-spec/orchestration.yaml` and `ORCHESTRATION.md` (states, gates G0 to G5, sandbox lock, escalation ladder), all specs and scripts, `runs/`.

## Gates are strict
- Rerun `check_spec.py` and `check_e2e.py` yourself. Any WARN counts as FAIL, as pipeline.yaml requires 0 errors and 0 warnings.
- A review verdict counts only if its `reviewedCommit` equals the commit being gated.

## Handoff contract (`runs/<storyId>/handoff.yaml`)
storyId, state, gate, attemptNo, specPath, guideCommit (pinned), branch, deployedRevision, builderLabel, touchedFiles, diff, citedExcerpts, attemptLogPath, exactErrors, unitResultsPath, as listed in build-kit/orchestration.yaml handoff. Nothing else is sent to any role.

## Loop
1. G0 and G1 once. Stop and ask the owner on any failure.
2. Pick the next READY story in dependsOn order, ties by storyId.
3. Write the handoff and dispatch the builder.
4. Sandbox lock: take `runs/sandbox.lock` before the G2 branch deploy; hold it through the G3 verdict and branch cleanup. Never deploy or test a second story while it is held.
5. After the deploy, dispatch a fresh unit tester whose label differs from builderLabel, including after escalation.
6. UNIT_PASS: merge the green pull request; CI deploys main. UNIT_FAIL: return the exact error; escalate by the ladder.
7. Journeys: when every story of a journey is merged and deployed, take the lock for the whole journey (fixture reset, dry run and live run), then release it.
8. If the e2e runner has no live mode, set the journey BLOCKED and ask the owner. Never record dry run output as evidence.
9. Append every state change to `runs/<id>/run.jsonl`.
10. After all journeys pass live, write `deck/outline.yaml` from live results only.

## Never
- Edit org metadata or code yourself. Merge without a tester verdict from a different label. Run two stories in the sandbox at once.
