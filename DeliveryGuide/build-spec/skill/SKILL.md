---
name: build-spec-author
description: Write one build spec YAML for one DeliveryGuide story, from the template and two worked examples, so a builder agent can build and verify it in a sandbox without guessing.
---

# Build spec author

## Inputs (read only these)
1. `build-profile.yaml` (shared rules, read once), `build-spec.template.yaml` and both files in `examples/`.
2. The story row from `stories.csv` and its rows in `acceptance-criteria.csv`.
3. Its capability rows in `capabilities.csv` (prerequisites, limits, relatedObjects).
4. Its screen rows in `external-screens.csv`.
5. Doc excerpts for every sourceId the story's ACs cite. Nothing else.
6. Any older epic story note for the same feature (Build and test table, demo kit, pitfalls).

## Output
`build-specs/<storyId>.yaml`, same keys and order as the template. Nothing else.

## Steps
1. Copy the template. Fill storyId, capabilityIds, title from the story row.
2. requires: list features from the capability prerequisites only. Never copy profile content (target, preflight, escalation, outside writes, run log, common docs or pitfalls) into the spec.
3a. devDocs: from docsources.csv, list every developer source the build needs: object reference for each related object, the setup or config guide, the API or metadata reference, beyond the profile's commonDevDocs. Say what the builder takes from each. If a needed developer doc is not in docsources.csv, add it to openQuestions as a source request; never paste a URL.
3. dependsOn: list stories whose components this story needs (store, buyer access, products).
4. components: one row per Salesforce piece the ACs need, from relatedObjects and the excerpts. Use the exact API name only if an excerpt or an older run gives it; else `apiName: TODO`. Prefer `tool: mcp` for reads and verify, `cli` for deploys and data. Use `browser` only when no API path exists, and say why in a comment.
5. testData: name every record and user the ACs need, including a second account or user for any Permission AC. Point to fixture and reset scripts; never describe manual setup.
6. steps: ordered, one tool each, each with a machine checkable `expect` and `maxAttempts`.
7. checks: at least one per AC id. Reference the acId only; wording comes from acceptance-criteria.csv. Prefer a `sf data query` or MCP read with an exact expected value. Use a browser check only for what a user must see, and set `asUser`.
8. knownPitfalls: lessons from older runs of this feature only; general ones live in the profile.
9. sourceQuotes: for every acId in checks, at least one `{acId, sourceId, section, quote}` entry quoting the official page word for word, at most 300 characters. If a quote is missing, add a line in openQuestions naming the gap.
10. openQuestions: every TODO that a person must answer.
11. Run `python3 check_spec.py build-specs/<storyId>.yaml`. Fix every ERROR before handing over.

## Rules
- Never invent an API name, id, field, flow name or setting. Unknown means TODO.
- Every component cites a devDocs source or an observed run.
- Every component and check traces to an AC, a sourceQuotes entry or an observed run.
- `observed: true` only when an older run's evidence shows it in an org.
- No credentials, org ids or user names in the file. Aliases only.
- No writes to ClickUp or any tracker. `outsideWrites: none`.
- Keep comments short. No prose sections.

## Done when
- check_spec.py reports 0 errors.
- Every AC id in the story has a check.
- Every TODO is listed in openQuestions.

## End to end journey scripts
Write these only after every story in the journey has a spec that passes.
- Inputs: the journey row in journeys.csv, its rows in journey-steps.csv, the specs of its stories, build-profile.yaml.
- Output: e2e/<journeyId>.yaml from e2e/e2e-journey.template.yaml; e2e/JRN-01.yaml is the sample.
- Steps follow journey-steps.csv exactly. Point to the acId; never copy the check.
- Actor and every check's asUser must be in users; each user must exist in its fromStory spec.
- uses names only the record or state the step really needs, from an earlier carry or a setup.provides key; steps with no real input use [].
- carries names only values a later step uses (record id); final steps carry nothing. Setup-created inputs go under `setup.provides`.
- evidence names the concrete artifact saved in the run folder: a query on which object, or a screenshot of which page.
- Actor is the person who really does the step (for example the seller approves a quote), matching the check's asUser when it has one.
- List in prerequisiteStories any dependsOn story the journey does not build earlier.
- Done when check_e2e.py reports 0 errors and 0 warnings and run_e2e.py --dry-run writes a results file.
