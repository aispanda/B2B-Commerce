# DeliveryTemplate

Generic, repeatable delivery pipeline distilled from the ABC Med B2B Commerce run. It takes a product from official sources to stories, acceptance criteria, journeys, KPIs, build specs, e2e scripts and build/test evidence. All outputs stay DRAFT and NOT RUN until a sandbox exists. The template is not evidence of implementation or acceptance.

## Files

| File | Purpose |
|---|---|
| `run.yaml` | Run config: product, release, fictional company, sandbox needs, source mode, allowed domains, status. |
| `pipeline.yaml` | Ordered stages S1 to S11 with input, output, template, rules and gate. |
| `rules.md` | Carried B2B rules, one line each with origin. |
| `sources-step.md` | How S1 researches sources in `official-docs-only` mode. |
| `check_template.py` | Completeness, header, config and forbidden name checker. |
| `templates/*.csv` | Header plus one ABC Med EXAMPLE row per source CSV. `kpis.csv` and `dashboards.csv` are provisional and align when KPI-1 lands. `om-template-map.csv` is an optional product specific map and is excluded. |

## Stage order, owners and gates

Agentic IDE labels only. A is high; B is medium; C and D are medium in fresh sessions; E is high; F is frontier.

| Stage | Output | Owner | Gate after stage |
|---|---|---|---|
| S1 Sources | `sources.csv`, `decisions.csv` | Agentic IDE A, high | Checker PASS, owner approves source scope, Duet review |
| S2 Capabilities | `capabilities.csv`, `data-entities.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S3 Stages | `stages.csv`, `external-screens.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S4 Personas | `personas.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S5 Stories | `stories.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S6 Acceptance criteria | `acceptance-criteria.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S7 Journeys and steps | `journeys.csv`, `journey-steps.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S8 KPIs and dashboards | `kpis.csv`, `dashboards.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S9 Build specs | `build-spec/build-specs/*.yaml` | Agentic IDE B, medium | `check_spec.py` PASS, run by Agentic IDE A |
| S10 E2E scripts | `build-spec/e2e/*.yaml` | Agentic IDE B, medium | `check_e2e.py` PASS and dry run exit 0, run by Agentic IDE A |
| S11 Build, test, demo, deploy | `build-spec/orchestration.yaml`, run logs | A ORCH, B BUILDER, C UNIT_TESTER fresh, D E2E_TESTER fresh, E then F escalation | Gates G0 to G5 in `build-spec/orchestration.yaml` |

S1 to S8 owner is Agentic IDE A, but A is not the only gate: each needs the checker or validator PASS plus Duet review. S1 also needs owner approval of source scope. Rules live in `pipeline.yaml`, `rules.md` and `sources-step.md`.

## Start a new run

1. Each product run lives in its own new repo, name TODO by owner, with its own fictional company. Company rule: fictional name only; never a real client or legacy name.
2. Copy `DeliveryTemplate/` into the new repo. Replace the EXAMPLE rows in `templates/` with product rows and remove the EXAMPLE markers. Keep one row per CSV as the worked example or drop examples after the first real row.
3. Copy shared checkers and kit into the new repo root; do not reference another repo. Copy the build spec kit into `build-spec/` (`build-profile.yaml`, `build-spec.template.yaml`, `check_spec.py`, `check_e2e.py`, `e2e/e2e-journey.template.yaml`, `orchestration.yaml`, `ORCHESTRATION.md`) and the page gate into `tools/page-gate/`. In the reference repo the kit lives under `DeliveryGuide/build-spec/`.
4. Fill `run.yaml`: product, release, fictional company, sandbox licenses and features, `sourceMode`, `sourceSheets` when sheets, allowed domains, status DRAFT.
5. Run `uv run --with pyyaml python3 DeliveryTemplate/check_template.py` before S1 and after template changes. With a reference guide (`--reference <path>`, default `../DeliveryGuide` when present) it compares headers and build kit template paths to that guide. With no reference it prints `INFO: no reference guide, headers taken from templates/`, checks template headers for presence and uniqueness only, and resolves S9 to S11 template paths against the new repo root (`build-spec/` from step 3). Forbidden name scan runs on the new run folder too.
6. Work one stage at a time in order. Do not start the next stage until the gate after the current stage passes. Stop and ask the owner on missing access, missing official source, scope change or final escalation failure.

KPI note: `kpis.csv` and `dashboards.csv` templates are provisional from the KPI-1 brief header list. Align them when KPI-1 lands in DeliveryGuide. The checker compares against DeliveryGuide CSVs when present, otherwise against the brief header list.
