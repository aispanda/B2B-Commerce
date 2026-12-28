---
name: acceptance-criteria
description: Use for stage S6 to write Gherkin acceptance criteria rows in acceptance-criteria.csv for stories from S5, each traced to cited official sources.
---
# Acceptance criteria (S6)

## Inputs
- The slice's story rows, their capability and screen rows, sources.csv, and doc-excerpts.md blocks for the cited sources.
- `gherkin-rules.md` in this folder.

## Steps
1. Write 2 to 5 criteria per story with at least one Positive. This count is a hard rule; a gap never waives it.
2. Negative, Permission, Failure and Boundary only where a cited excerpt supports one; otherwise list a named gap and still meet the count with Positive or Boundary criteria. Empty states are Positive. Boundary numbers come only from capability limits.
3. Fill the template header: id `<storyId>-AC-NN`, storyId, type, tags (lowercase `@<type>` plus option tags when the run uses them), scenario, given, when, then, evidence, sourceIds, verificationStatus NOT RUN, status.
4. One When per criterion. Several Given or Then clauses joined with ` | `; no empty parts.
5. evidence names what a tester can see: a record field, a page state or an API result. Never quoted error text.
6. sourceIds are active sources in the story's capability and screen source union.
7. Run `check_template.py`; in a guide repo also the exporter and validator. Then run plain-language-pass.

## Done when
- Zero FAIL; every story has 2 to 5 criteria with at least one Positive.
