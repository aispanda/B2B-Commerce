# ABC Med — B2B Commerce Delivery Guide

Static, zero-build interactive guide for the reusable medical-device B2B commerce reference asset and the fictional ABC Med worked example.

Open `index.html` through a local HTTP server or the GitHub Pages URL:

- GitHub Pages: `https://aispanda.github.io/B2B-Commerce/DeliveryGuide/`
- Local preview: `python3 -m http.server 8774` from this folder, then `http://localhost:8774/`.

## What is in the guide

What the guide holds today:

- **14-stage journey spine** populated in `stages.csv`
- five consolidated personas: `PER-BUYER` (Buyer), `PER-ADMIN` (Admin), `PER-FINANCE` (Finance), `PER-INVENTORY` (Inventory), `PER-SERVICE` (Service)
- capabilities across all 14 stages, each with route, disposition, sources, evidence and verification state; all in-scope capabilities are covered by at least one story
- fictional ABC Med user stories with Gherkin acceptance criteria; every story is `DRAFT` / `NOT RUN`
- external LWR storefront screens mapped to capabilities and data entities
- data entities from the `DataModel` journey object inventory
- curated sources registered for reuse (Salesforce docs, Trailhead, official Salesforce GitHub, industry/standards/regulatory references, project DataModel guide), plus `om-template-map.csv` mapping the Order Management flow templates from the owner's inventory to capabilities, stories, subflows, out-of-scope or deferred with a reason
- end to end journeys in `journeys.csv` and `journey-steps.csv`; every active story maps to at least one journey step (validator check)

Current counts are printed by `export_delivery_guide.py` and shown on the page.

## Source of truth

Edit the CSV files in `data/source/` only:

| File | Entity |
|---|---|
| `stages.csv` | journey stages and primary personas |
| `personas.csv` | personas: `id, name, role, goals, challenges` |
| `capabilities.csv` | capabilities, route, disposition, sources, evidence/verification |
| `enablers.csv` | platform mechanisms, setup, integration, test tooling, deploy steps and NFRs: id, name, type, enablesCapIds, mechanism, limits, sourceIds, status; each enabler enables at least one in-scope capability |
| `stories.csv` | stories and child-side links |
| `acceptance-criteria.csv` | Gherkin acceptance criteria (Gherkin steps use ` | ` for multiple lines) |
| `external-screens.csv` | external LWR storefront screens only: id, title, route, stage, personas, purpose, key states, capabilities, dataEntities, sources, status. Internal Salesforce OOTB/configurable pages are out of scope and the filename makes the scope explicit |
| `data-entities.csv` | journey objects from the DataModel guide: id, name, apiName, stage, subcategory, classification, role, meaning, example, notes, sourceIds, sourceUrl, status. `sourceUrl` is a direct official Salesforce object-reference link from the DataModel snapshot (blank for external records and captured Custom / packaged inventory rows) |
| `decisions.csv` | requirement-source decisions |
| `sources.csv` | curated source register: `id, title, url, versionOrState, lastChecked, supports, limits, category, useFor, topics, authorityTier, status` |
| `journeys.csv` | end to end journeys (process flow and scenarios): `id, name, personaId, narrative, storyIds, demoScenario` (storyIds in step order; demoScenario optional) |
| `journey-steps.csv` | ordered journey steps: `journeyId, stepNo, stageId, storyId, acId, personaId, handoff`. Each step is one Positive or Boundary AC; `handoff` names the record passed to the next step. A per stage flow is a filter on `stageId` |
| `kpis.csv` | KPIs grouped by dashboard: `id, name, successFactor, measures, formula, guardrail, dataSource, stageIds, dashboardId, sourceIds, baseline, target, evidenceStatus, verificationStatus`. Baselines and targets are `TODO`; verification is `NOT RUN`. |
| `dashboards.csv` | KPI dashboards: `id, name, audience, purpose, kpiIds, reports, sourceIds`; reports name a primary Salesforce object from `data-entities.csv`. |
| `om-template-map.csv` | coverage map for the owner's 35 Order Management flow templates: `templateId, name, disposition, capabilityId, storyIds, decisionId, sourceIds, reason` |
| `ui-copy.csv` | page copy and labels: `key, text, notes`; placeholders use `{name}`. The exporter fails on duplicate keys or empty text. |

Links are stored once on the child side. `export_delivery_guide.py` generates reverse links, coverage rows, `ui`, `data/delivery-guide-data.json` / `.js`, and `design/tokens.css` from `design/tokens.json`. `workbook-snapshot.json` is deliberately not used in this guide.

**Screen scope:** every stage has internal Salesforce OOTB/configurable pages, but those are not inventoried here. `external-screens.csv` covers only **external LWR storefront screens**; the filename is the scope signal. Generated `stage.screenIds` counts storefront screens only — 0 means no storefront screen is mapped to that stage, not that internal Salesforce UI is missing.

## Build specs

`build-spec/` contains the reviewed build-spec kit for the stories: shared profile, template, checker, skill instructions, two frozen worked examples in `build-spec/examples/`, one build spec per story in `build-spec/build-specs/`, and end to end journey scripts in `build-spec/e2e/`. Start with `build-spec/README.md` and `build-spec/HANDOFF.md`. All specs and scripts are DRAFT authoring aids, not implementation or verification claims.

```bash
python3 -m pip install pyyaml
python3 DeliveryGuide/build-spec/check_spec.py DeliveryGuide/build-spec/build-specs/US-001.yaml DeliveryGuide/data/source
```

## Regenerate and validate

```bash
cd DeliveryGuide
python3 export_delivery_guide.py
python3 validate_guide.py
# for capability-only batches before stories exist:
python3 validate_guide.py --gaps warn
```

`--gaps warn` turns missing stories for in-scope capabilities into WARN lines instead of FAIL so a capability batch can be validated honestly; story batches and publish builds run strict (no `--gaps warn`).

`--gaps warn` turns missing stories for in-scope capabilities into WARN lines instead of FAIL so a capability batch can be validated honestly; story batches and publish builds run strict (no `--gaps warn`).

## Page gate

After the validator and the spec and e2e checks, run the page gate from the repo root:

```bash
cd tools/page-gate
npm ci
npm run setup
node check_pages.mjs ../../DeliveryGuide
```

A page change is not done until the gate passes. Exit 0 is PASS; exit 1 is FAIL with screenshots in `tools/page-gate/failures/`.

For source lookup, prefer explicit `sourceIds`/`docRefs` on the capability or story. If starting from a stage/task, filter the source register:

```bash
python3 DeliveryGuide/find_sources.py --use-for solution-design --topic checkout --category "Salesforce B2B Commerce" --limit 8
```

Then read only the named source sections/excerpts and cite `sourceIds`; do not search all source titles blindly.

The validator enforces:

- ID patterns, uniqueness and resolvable links
- closed vocabularies and child-side link rules
- in-scope capabilities have at least one story; non-in-scope need a reason or decision
- capability names and story title, iWant and soThat contain no platform technical term from the profile (whole word, case insensitive); old allowlisted rows stay pending owner review
- every enabler has at least one in-scope enablesCapId
- every story has a requirement source and at least one positive and one negative/failure/permission AC
- non-empty Gherkin steps and evidence; no placeholders
- public-build rules: no `Org-verified`, `Passed`, `Client-specific` or client applies-to rows
- URL allowlist and optional local denylist
- `__c` API names marked candidate/open
- generated JSON counts and honest gap-count reporting

## Sources and authority

- Salesforce documentation is the capability/functionality harness — not requirements authority and not proof of target-org behavior.
- `data/source/sources.csv` is the curated source register: official Salesforce docs/Trailhead, official Salesforce GitHub, and selected industry/standards/regulatory references. URLs must pass `validate_guide.py`'s allowlist.
- Business requirement sources and decisions live in `decisions.csv`; story `requirementSource` points to them.
- `evidenceStatus` is `Documented` or `Candidate`; `verificationStatus` is `NOT RUN` in this public build.
- Future real client overlays belong in a separate private folder/repo; the validator rejects client rows in this public asset.
- Do not put URLs directly in story text; cite `sourceIds`/`docRefs` that resolve to `sources.csv`. The only raw-URL exception is `data-entities.csv` `sourceUrl`, which carries the direct official Salesforce object-reference link from the DataModel snapshot and must pass the validator allowlist.
- Prefer standard Salesforce objects and features. Do not propose or recommend custom objects/fields (`__c`) unless unavoidable; records captured as `Custom / packaged` in `data-entities.csv` are DataModel inventory, not recommendations.
- If an optional `data/denylist.local.txt` file is present, the validator checks it; it is never committed.

