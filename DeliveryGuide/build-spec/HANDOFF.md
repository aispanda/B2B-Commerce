# Handoff: write build specs for the remaining 50 stories

You are writing build specs, not building. Read only. No org, MCP, CLI or browser calls. No ClickUp or tracker writes.

## Paths

All paths are relative to the repository root (the directory that contains `DeliveryGuide/`). Change directory to the repo root before running commands.

- Build spec folder: `DeliveryGuide/build-spec/`. PyYAML must be installed (`python3 -m pip install pyyaml` or `uv run --with pyyaml python3 ...`).
- Source CSVs: `DeliveryGuide/data/source/`.
- Stage excerpts, if the owner provides them: `runs/STAGE-<STAGE>/doc-excerpts.md`. Keep local/private excerpt files out of the public repo unless approved.

## Read once per session

1. `DeliveryGuide/build-spec/build-profile.yaml` (shared rules; never copy into a spec)
2. `DeliveryGuide/build-spec/skill/SKILL.md` (how to write one spec; follow it exactly)
3. `DeliveryGuide/build-spec/build-spec.template.yaml`
4. `DeliveryGuide/build-spec/examples/US-039.yaml` and `DeliveryGuide/build-spec/examples/US-002.yaml` (done; do not redo)

## Per story inputs (rows or blocks for this story only)

- `DeliveryGuide/data/source/stories.csv`
- `DeliveryGuide/data/source/acceptance-criteria.csv`
- `DeliveryGuide/data/source/capabilities.csv`
- `DeliveryGuide/data/source/external-screens.csv`
- `DeliveryGuide/data/source/docsources.csv`
- Excerpts: stage `doc-excerpts.md`, only blocks for sourceIds the story cites (owner-provided)
- Older epic notes for the same feature, if present: `epics/<epic>/stories/<story>/README.md`

## Output

`DeliveryGuide/build-spec/build-specs/<storyId>.yaml`, one per story, plus `DeliveryGuide/build-spec/build-specs/progress.jsonl`. Nothing else in the repo.

## Order and batches

Work one batch at a time. After each batch, stop and report.

1. Batch 1 (review gate): US-004, US-001, US-003, US-030, US-023. Stop until the owner says go.
2. Access: US-005 to US-012
3. Catalog: US-013 to US-017
4. Pricing and promotions: US-018 to US-022
5. Quotes and cart: US-024, US-025, US-026 to US-029
6. Order capture and fulfillment: US-031 to US-035
7. Tax and returns: US-036, US-037, US-038, US-049, US-050
8. Invoices and payments: US-040 to US-044
9. Service and operations: US-045 to US-048, US-051, US-052

## Per story loop

1. Write the spec with the skill.
2. Run `python3 DeliveryGuide/build-spec/check_spec.py DeliveryGuide/build-spec/build-specs/<storyId>.yaml DeliveryGuide/data/source`
3. Fix every ERROR. Maximum 3 tries; then stop that story and log it.
4. Append one line to `DeliveryGuide/build-spec/build-specs/progress.jsonl`:
   `{"story":"US-0NN","errors":0,"todo":N,"tries":N,"status":"done|stuck","note":""}`

## Hard rules

- Never invent an API name, id, flow, field or URL. Unknown is TODO plus an openQuestions line.
- devDocs use sourceIds from docsources.csv only. Missing doc is an openQuestions source request.
- Every AC of the story gets at least one check. Prefer CLI or MCP reads with exact expected values.
- Permission ACs need a second user or account in testData.
- Never write credentials, tokens, passwords, org IDs, real customer emails or private paths into specs or logs.
- Keep each spec lean. No prose sections. Comments one line.
- Review YAMLs from the independent reviewer stay out of the public repo; record review outcomes in `build-specs/REVIEW-LOG.md`.
- Page gate: after the validator and the spec and e2e checks, run the page gate from the repo root (`cd tools/page-gate && npm ci && npm run setup && node check_pages.mjs ../../DeliveryGuide`); a page change is not done until the gate passes.

## Batch report (send to the owner)

- Stories done and stuck, with error and TODO counts from progress.jsonl.
- The top recurring TODOs across the batch (one owner answer, not fifty).
- Any story whose ACs could not be checked by script, and why.
