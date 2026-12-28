---
name: unit-test
description: Use as the unit tester in stage S11, in a fresh session under a label different from the builder, to run every spec check against the deployed branch and record results.
---
# Unit test (S11)

## Steps
1. Confirm your label differs from the builder label in handoff.yaml. Stop if not.
2. Run every check for every criterion against the deployed branch state.
3. For each check write expected, actual, PASS or FAIL to `runs/<storyId>/unit-results.yaml`, with your label and a fresh session marker.
4. FAIL carries the exact error text.

## Never
- Edit code, specs or state. Reword an expected value to make it pass.
