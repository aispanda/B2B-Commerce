---
name: build-spec-author
description: Use for stage S9 to write one build spec YAML for one story, from the template and two worked examples, so a builder can build and verify it in a sandbox without guessing.
---
# Build spec author (S9)

## Inputs (only these)
- `build-spec/build-profile.yaml` (read once; never copy into a spec), `build-spec/build-spec.template.yaml`, the two specs in `build-spec/examples/`.
- The story row, its acceptance criteria, capability, screen and source rows, and doc excerpts for the cited sources.

## Steps
1. Copy the template; keep its keys and order.
2. requires: features from capability prerequisites only.
3. devDocs: every developer source the build needs, from docsources.csv; a missing one is an openQuestions source request.
4. dependsOn: stories whose components this story needs.
5. components: one row per platform piece the criteria need. Exact API name only if an excerpt or an observed run gives it, else `TODO`. Prefer `mcp` for reads, `cli` for deploys and data, `browser` only when no API path exists, with a comment why.
6. testData: every record and user the criteria need, including a second user for any Permission criterion; point to fixture and reset scripts.
7. steps: ordered, one tool each, each with a machine checkable `expect` and `maxAttempts`.
8. checks: at least one per criterion id, exact expected values; browser checks only for what a user must see, with `asUser`.
9. sourceQuotes: for every acId in checks, at least one `{acId, sourceId, section, quote}` entry quoting the official page word for word, at most 300 characters. If a quote is missing, add a line in openQuestions naming the gap. Checks reference ACs by acId only; pull wording from acceptance-criteria.csv, never copy it into the spec.
10. openQuestions: every TODO a person must answer.
11. Run `python3 build-spec/check_spec.py build-spec/build-specs/<storyId>.yaml DeliveryGuide/data/source`. Fix every ERROR and every WARN; three tries, then log the story as stuck. The orchestrator reruns it strict.

## Never
- Invent an API name, id, field, flow or setting. Write credentials, org ids or user names. Call an org.
