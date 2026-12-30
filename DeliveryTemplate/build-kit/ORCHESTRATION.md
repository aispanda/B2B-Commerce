# ORCHESTRATION: build, unit test and end to end test plan

profile: profiles/<platform>.yaml (set in run.yaml)

Plan only. No live calls now. Anything not yet known about the sandbox stays TODO. The machine readable rule file is `orchestration.yaml` in this folder.

## Tooling

* `mcp.name` from the platform profile: records and API; probe is `mcp.probe` from the platform profile.
* `cli.name` from the platform profile, logged in to the sandbox: metadata deploy and retrieve, tests and queries; `cli.loginCheck` and `cli.limitsCheck` come from the platform profile.
* `patternSkills` from the platform profile: platform patterns. Install with `patternSkills.installCommand` from the platform profile in the build repo, with `patternSkills.pinnedVersion` from the platform profile. Loaded by `patternSkills.loadedBy` from the platform profile; testers do not need it. Does not replace `cli.name` steps for deploy, retrieve and tests. Source: `patternSkills.repo` from the platform profile.
* Local models: context window 32k to 64k tokens for medium roles; tool schemas, spec and sourceQuotes must fit.
* Browser with Playwright: user checks and screenshots.
* GitHub: branches, pull requests, CI status and deploy on merge.

## Agentic IDEs and intelligence levels

The plan names only agentic IDEs and intelligence levels. Levels are medium, high and frontier. Real model names stay only in local private config.

* Agentic IDE A, high: ORCH and DECK session.
* Agentic IDE B, medium: primary BUILDER session.
* Agentic IDE C, medium, fresh session: UNIT_TESTER.
* Agentic IDE D, medium, fresh session: E2E_TESTER.
* Agentic IDE E, high: first escalation session.
* Agentic IDE F, frontier: final escalation session.

## Roles

* ORCH (Agentic IDE A, high): reads this plan, picks the next READY story in dependsOn order across all specs with ties by storyId, manages the sandbox lock, dispatches work, runs gates, logs state, escalates, merges green pull requests and writes the deck outline after all journeys pass. Never edits target-platform configuration itself.
* BUILDER (Agentic IDE B, medium): runs one story spec, using `mcp.name` then `cli.name` from the platform profile then browser, pushes only to build/<storyId>, deploys the branch to the sandbox for unit checks after CI validate, and opens one pull request per story. Never marks its own checks PASS.
* UNIT_TESTER (Agentic IDE C, medium, fresh session): runs the spec checks against the exact deployed branch state and writes unit results. Label must differ from the builder label, including after escalation. Cannot edit code, specs or state.
* E2E_TESTER (Agentic IDE D, medium, fresh session): runs one journey script after all its stories are merged and deployed. Captures passed step screenshots and records record links. Label must differ from the builder label, including after escalation. Cannot edit code, specs or state by hand.
* ESCALATION (Agentic IDE E, high, then Agentic IDE F, frontier): receives only the handoff bundle when the ladder says so.
* DECK (Agentic IDE A, high): after all journeys pass, writes `deck/outline.yaml` from results.

Build order is dependsOn order across all specs (topological, ties by storyId). HANDOFF.md is the spec writing guide, not the build order.

## States

READY: G0 passed and every dependsOn story is UNIT_PASS or E2E_PASS.
BUILDING: BUILDER is running the story steps on its branch.
BUILT: G2 passed; all build steps met expect; unit test not run yet.
UNIT_PASS: G3 passed by a tester label different from the BUILDER label.
UNIT_FAIL: G3 or G5 failed; exact error attached; returns to BUILDING.
E2E_PASS: every journey containing the story passed its live run after deploy.
BLOCKED: stop condition hit or Agentic IDE F frontier escalation failed; owner decision required.

Transitions: READY to BUILDING; BUILDING to BUILT; BUILT to UNIT_PASS or UNIT_FAIL; UNIT_FAIL to BUILDING; UNIT_PASS to E2E_PASS; E2E_PASS to UNIT_FAIL on a later journey failure; any state to BLOCKED on a stop condition.

## Gates and escalation

* G0: `check_spec.py` and `check_e2e.py` pass. Attempts: 1. Failure stops the run as a plan defect.
* G1: PF-01 `mcp.probe` from the platform profile read only call works; PF-02 `cli.limitsCheck` from the platform profile works for the sandbox login; PF-03 `patternSkills` from the platform profile present in the build repo at the recorded version. Attempts: 1. Failure stops and asks the owner.
* G2: every spec step meets expect on the exact branch build; CI `deploy.validateCommand` and `deploy.testCommand` for `deploy.testScope` from the platform profile pass. After CI validate passes, BUILDER deploys build/<storyId> to the sandbox with `deploy.deployCommand` and `deploy.testCommand` for `deploy.testScope` from the platform profile, under the sandbox lock. G3 runs against that deployed branch state. Attempts per step: 3. Same error twice moves from Agentic IDE B medium to Agentic IDE E high. Second failed cycle or exhausted attempts moves to Agentic IDE F frontier. Final escalation failure sets BLOCKED and stops.
* G3: UNIT_TESTER fresh session runs every check for every acceptance criterion on the deployed branch state in the sandbox. Fix cycles: 3, counted on the same ladder. Failure sets UNIT_FAIL with exact expected and actual error and returns to BUILDER. UNIT_TESTER label must differ from the builder label, including after escalation.
* G4: dry run once, then live run in journey order after every story in it is merged and deployed. ORCH takes the sandbox lock for the whole journey run (fixture reset, dry run and live run) and releases it after results; no story deploy or test runs while a journey holds it. Dry run failure stops the run. Live failure sets UNIT_FAIL on the failing story with the exact error from `results.yaml`, returns to BUILDER and captures no deck screenshot. Fix cycles: 3 on the same ladder. E2E_TESTER label must differ from the builder label, including after escalation.
* G5: `runs/<journeyId>/<runId>/results.yaml` is written in the template shape, with screenshots and record links as evidence. Failure returns the exact error to BUILDER; failure screenshots stay for diagnosis only.

## Sandbox lock

One story at a time holds the sandbox. ORCH records the holder in `runs/sandbox.lock` before G2 deploy, with storyId, branch, gate and time. The lock runs from G2 deploy through the G3 verdict and is cleared after G3 and any branch cleanup. If another story holds the lock, wait; never deploy or test another story. ORCH takes the sandbox lock for the whole journey run (fixture reset, dry run and live run) and releases it after results; no story deploy or test runs while a journey holds it.

## Handoff and context

ORCH stores handoff for each story under `runs/<storyId>/`: `run.jsonl` (append only event log), `handoff.yaml` (latest bundle: spec, sourceQuotes, branch, diff, touched files, attempt log, exact errors, gate and attempt number) and `unit-results.yaml` (tester output). Give each role only its spec, sourceQuotes and its own task; for fixes add the branch diff and exact errors. Never send the full repo, unrelated specs, credentials, tokens or private paths. Local agentic IDEs do the loop; escalate only by the ladder.

## Journey state

Each journey run uses one gitignored `.run-state.json`, created by `setup.create` and reset by `setup.reset` or `teardown.reset`. Before each live journey run, run that journey fixture reset so leftover data from a failed run cannot leak into the next one. The runner seeds `setup.provides`. Before each step it loads the file and passes only keys listed in `uses` that came from `setup.provides` or an earlier step `carries`. After a step passes, the runner writes each key in `carries` from the actual record or page result. E2E_TESTER never edits state by hand. A failed step writes no carries and stops the journey when `stopOnFail` is true.

## GitHub flow

The build happens in a separate build repo, name TODO. It holds `source.rootFolder` from the platform profile, CI workflows and run logs only. Plans, stories, specs and scripts stay in the planning repository for now. The build repo reads specs and journey scripts from a pinned planning repository commit recorded in each pull request and `results.yaml`.

`main` is protected: no direct pushes, pull request required, CI must pass. The owner turns on branch protection in GitHub; this is a prerequisite, not just text in the plan. Sandbox auth for CI lives in GitHub secrets set by the owner; never in the repo or plan.

Each story gets a short branch `build/<storyId>`. BUILDER pushes only there and opens one pull request with the spec id, attempt log link, `results.yaml` and pinned planning repository commit. Required checks are `check_spec`, `deploy.validateCommand` from the platform profile against the sandbox as check only, `deploy.testCommand` for `deploy.testScope` from the platform profile, and the UNIT_TESTER verdict as a pull request comment or status after the branch deploy. After CI validate passes, BUILDER deploys the branch to the sandbox under the sandbox lock and holds the lock through the UNIT_TESTER verdict. ORCH merges only when all checks are green and the UNIT_TESTER label differs from the builder label, including after escalation. On merge to `main`, CI deploys `main` to the sandbox; the sandbox then matches `main` again after the branch deploy. ORCH takes the sandbox lock for the whole journey run (fixture reset, dry run and live run) and releases it after results; no story deploy or test runs while a journey holds it. E2E_TESTER runs the journey only when every story in it is merged and deployed.

## Demo screenshots, record links and deck

After a step passes, E2E_TESTER saves one clean full screen Playwright screenshot at fixed size 1440x900 to `runs/<journeyId>/<runId>/shots/<stepNo>-<acId>.png` and lists it in `results.yaml` evidence. Failed steps keep their own failure screenshot for diagnosis and never use it in the deck. Never capture setup pages, logins, tokens or real customer data; use demo data only.

For every passed step, record the ids it created or used from carries and `.run-state.json`, with object names, in `results.yaml`. Each slide in `deck/outline.yaml` lists `recordLinks` as `{label, object, id, url}`. Record links use `recordLink.pattern` from the platform profile; user surface screens use `userSurface` from the platform profile. Read `<base>` using `recordLink.baseCommand` from the platform profile at run time; never hard code or commit it. Demo data only; no links to users, credentials, setup pages or payment details.

After all journeys pass, the DECK step writes `deck/outline.yaml`: one slide per journey step in journey order, with title from the AC title, image path, one line caption and record links. No deck building now. Viewers need a sandbox login with read access; links break after a sandbox refresh.

## Stop and ask the owner

* Scope change.
* Missing access: `mcp.name` or `cli.name` from the platform profile, browser, GitHub or secrets.
* Any write outside the sandbox.
* Any acceptance criterion still failing after Agentic IDE F frontier escalation.
* Sandbox not available or branch protection missing.

## Prerequisites and TODO

The owner creates the sandbox and provides alias, login and `mcp.name` from the platform profile setup; names the build repo; turns on branch protection for `main`; sets sandbox auth in build repo CI secrets. TODO: build repo name and URL; sandbox alias, API version and `userSurface` base domain method via `recordLink.baseCommand` from the platform profile; live mode in `run_e2e.py` for state read and write, screenshot capture, record links and results evidence; sandbox fixture scripts and exact target platform fields.
