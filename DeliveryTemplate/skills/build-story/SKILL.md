---
name: build-story
description: Use as the builder in stage S11 to build one story from its handoff bundle on its own branch and open one pull request.
---
# Build story (S11)

## Inputs
- `runs/<storyId>/handoff.yaml` only. Platform pattern skills (the pinned set named in build-spec/orchestration.yaml) for how to build a piece.

## Steps
1. Work on `build/<storyId>` only.
2. Run the spec steps in order, one tool each: MCP first, CLI second, browser last. Stop a step at its `maxAttempts`.
3. Reuse standard features before custom.
4. After CI validate passes, deploy the branch to the sandbox only while the orchestrator holds the lock for this story, with tests for touched classes. Record the deployed commit as deployedRevision.
5. Open one pull request with the spec id, attempt log, pinned guide commit and results.
6. Report BUILT with the exact output of each step's expect.

## Never
- Mark a check PASS. Push to main. Write outside the sandbox. Store credentials.
