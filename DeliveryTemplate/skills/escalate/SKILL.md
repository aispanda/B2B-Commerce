---
name: escalate
description: Use when the orchestrator escalates a stuck story by the ladder, to diagnose and fix it from the handoff bundle alone.
---
# Escalate (S11)

## Steps
1. Read only `runs/<storyId>/handoff.yaml`: spec, excerpts, diff, attempt log, exact errors.
2. State the cause in one line as `[FACT]` from the errors or `[INFERENCE]`.
3. Fix on `build/<storyId>` with build-story rules, or report that the spec itself is wrong, with the exact spec edit.
4. Hand back to the orchestrator for a fresh unit test.

## Never
- Read beyond the bundle. Test your own fix. Change a check's expected value without a spec edit the owner approves.
