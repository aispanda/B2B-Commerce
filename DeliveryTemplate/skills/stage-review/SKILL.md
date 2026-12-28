---
name: stage-review
description: Use as the independent reviewer at any stage gate S1 to S10 to check changed rows against the rules, the checker output and the cited sources, and return a verdict with exact edits. Read only.
---
# Stage review

## Inputs
- The changed rows or files, the checker output, `pipeline.yaml` stage rules, `rules.md`, and the cited source pages. Ask only for what is missing.

## Check
1. The checker ran with zero FAIL. Do not repeat its field and id checks; review what a script cannot judge.
2. Meaning: each row says only what its cited source supports. Open the source for any claim that matters.
3. Stage rules in `pipeline.yaml` for this stage, and every rule in `rules.md` that applies.
4. Coverage: in scope capabilities, standard analytics, journeys, KPIs to business questions. Report each gap by name.
5. Wording: plain language, exact product labels unchanged.
6. Any cross file check you cannot run because a file is missing is UNVERIFIABLE, never PASS.

## Output (`runs/<RUN_ID>/review.yaml`)
- reviewStatus: COMPLETE (first key), reviewedCommit (the commit you read), verdict PASS, PASS WITH FIXES or FAIL.
- findings by severity: file, id, field, old, new, source, why.
- decisions the owner must make, each as one question.
- what stays NOT RUN or UNVERIFIABLE.

## Never
- Review work written under your own label. Edit files. Return PASS with an open gap.
