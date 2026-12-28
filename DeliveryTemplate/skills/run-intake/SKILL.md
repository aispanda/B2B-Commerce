---
name: run-intake
description: Use at the start of a new product run to turn the owner's idea or business brief into run.yaml, the first decisions and an agreed work item template, before any source research.
---
# Run intake (ideation)

## Job
Agree with the owner what the run is for and how work will be tracked, so later stages do not argue about format.

## Inputs
- The owner's idea or business brief (not an official source; never cite it as product fact).
- `DeliveryTemplate/run.yaml`, `templates/decisions.csv`.
- `work-item-fields.md` in this folder.

## Steps
1. Fill `run.yaml`: runId, product, release, fictional company, sandbox licences and features, sourceMode, sourceSheets (only when sourceMode is sheets), allowedSourceDomains (official vendor docs only), status DRAFT. Leave unknowns `TODO`.
2. Draft scope decisions in `DeliveryGuide/data/source/decisions.csv`: in scope, out of scope, fictional company, sandbox. Fill id, statement, owner `Owner (TBC)`, date, status `Proposed`, authority, until the owner accepts.
3. Work item template: ask the owner which tracker they use (any tool, or a spreadsheet). Propose the fields from `work-item-fields.md`, mapped to that tool's own field names. Record the agreed mapping as one decision. Do not create items in any tracker.
4. List the open questions for the owner, one line each.
5. Run `uv run --with pyyaml python3 DeliveryTemplate/check_template.py`.

## Done when
- `run.yaml` has no TODO the owner can answer now.
- Scope decisions exist; the owner has accepted them or they are listed as open.
- The work item field mapping is recorded as a decision.

## Never
- Create tracker items, tickets or tasks.
- Treat the brief's names, figures or claims as real or as product fact.
