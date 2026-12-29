# DeliveryTemplate

Generic, repeatable delivery pipeline distilled from the ABC Med B2B Commerce run. It takes a product from official sources to stories, acceptance criteria, journeys, KPIs, build specs, e2e scripts and build/test evidence. All outputs stay DRAFT and NOT RUN until a sandbox exists. The template is not evidence of implementation or acceptance.

## Files

| File | Purpose |
|---|---|
| `run.yaml` | Run config: product, release, fictional company, sandbox needs, source mode, allowed domains, status. |
| `pipeline.yaml` | Ordered stages S0 to S11 with input, output, template, rules and gate. |
| `rules.md` | Carried B2B rules, one line each with origin, plus the plain language pass. |
| `sources-step.md` | How S1 researches sources in `official-docs-only` mode. |
| `check_template.py` | Completeness, header, config, template rule and forbidden name checker. |
| `repo-setup/` | S0 copies of the shared repo files, GitHub settings checklist and README Disclaimer snippet. |
| `profiles/` | Platform profiles: platform.template.yaml and platform-specific facts referenced by the build kit. |
| `build-kit/` | Neutral copies of build-profile.yaml, orchestration.yaml and ORCHESTRATION.md for the new repo; platform facts come from profiles/<platform>.yaml. |
| `agents/` | Role cards (roles.yaml), renderer and checker; see agents/README.md. |
| `skills/` | One skill per stage task plus shared working rules. |
| `templates/*.csv` | Header plus one ABC Med EXAMPLE row per source CSV, including `enablers.csv` for platform mechanisms, setup, integration, test tooling, deploy steps and NFRs. `om-template-map.csv` is an optional product specific map and is excluded. |

## Stage order, owners and gates

Agentic IDE labels only. A is high; B is medium; C and D are medium in fresh sessions; E is high; F is frontier.

| Stage | Output | Owner | Gate after stage |
|---|---|---|---|
| S0 Repo setup | Repo license, security and scan files, GitHub settings checklist | Agentic IDE A, high | `check_repo_files.py` PASS, owner confirms `repo-setup/CHECKLIST.md` |
| S1 Sources | `sources.csv`, `decisions.csv` | Agentic IDE A, high | Checker PASS, owner approves source scope, Duet review |
| S2 Capabilities | `capabilities.csv`, `enablers.csv`, `data-entities.csv` | Agentic IDE A, high | Checker PASS, Duet review; analytics coverage checked before S5 closes |
| S3 Stages | `stages.csv`, `external-screens.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S4 Personas | `personas.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S5 Stories | `stories.csv` | Agentic IDE A, high | Checker PASS, plain language pass, Duet review |
| S6 Acceptance criteria | `acceptance-criteria.csv` | Agentic IDE A, high | Checker PASS, plain language pass, Duet review |
| S7 Journeys and steps | `journeys.csv`, `journey-steps.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S8 KPIs and dashboards | `kpis.csv`, `dashboards.csv` | Agentic IDE A, high | Checker PASS, Duet review |
| S9 Build specs | `build-spec/build-specs/*.yaml` | Agentic IDE B, medium | `check_spec.py` PASS, run by Agentic IDE A |
| S10 E2E scripts | `build-spec/e2e/*.yaml` | Agentic IDE B, medium | `check_e2e.py` PASS and dry run exit 0, run by Agentic IDE A |
| S11 Build, test, demo, deploy | `build-spec/orchestration.yaml`, run logs | A ORCH, B BUILDER, C UNIT_TESTER fresh, D E2E_TESTER fresh, E then F escalation | Gates G0 to G5 in `build-spec/orchestration.yaml` |

S1 to S8 owner is Agentic IDE A, but A is not the only gate: each needs the checker or validator PASS plus Duet review. S1 also needs owner approval of source scope. Rules live in `pipeline.yaml`, `rules.md` and `sources-step.md`.

## Start a new run

1. Each product run lives in its own new repo, name TODO by owner, with its own fictional company. Company rule: fictional name only; never a real client or legacy name.
2. Run S0 from `repo-setup/`. Copy `LICENSE`, `LICENSE-CODE`, `SECURITY.md`, `.github/workflows/security-scan.yml`, `.github/dependabot.yml` and `tools/check_repo_files.py` to the new repo root. Replace `TODO` in `LICENSE-CODE`, update the advisory link in `SECURITY.md` to the new repo, and add the README Disclaimer snippet with `<repo-name>` replaced. Run `python3 tools/check_repo_files.py` and have the owner enable and confirm every item in `CHECKLIST.md`.
3. Copy `DeliveryTemplate/` into the new repo. Keep `templates/` unchanged with one EXAMPLE row each. Write product rows only to `DeliveryGuide/data/source/<name>.csv`, using the template header. `kpis.csv` and `dashboards.csv` follow the final KPI rules: 2 to 4 `name:object` reports per dashboard using objects in `data-entities.csv`, at least one KPI per stage, every journey reaching a KPI through its steps, every story and capability reaching a KPI through its stage, and baseline and target TODO.
4. Copy shared tooling and kit into the new repo root; do not reference another repo. Into `DeliveryGuide/`, copy `validate_guide.py`, `export_delivery_guide.py`, `index.html`, `guide.js`, `guide.css`, `components.js`, `design/` and `data/source/ui-copy.csv`. Rewrite `AGENTS.md` and `README.md` for the product. `find_sources.py` and `import_datamodel.py` are optional helpers. Copy no ABC Med data CSVs, JSON, `delivery-guide.md` or `llms.txt`; the exporter regenerates those. Copy the neutral build kit from `DeliveryTemplate/build-kit/` into `build-spec/` (`build-profile.yaml`, `orchestration.yaml`, `ORCHESTRATION.md`). Copy the remaining kit files from `DeliveryGuide/build-spec/` as worked example only (`build-spec.template.yaml`, `check_spec.py`, `check_e2e.py`, `run_e2e.py`, `e2e/e2e-journey.template.yaml`, `e2e/results.template.yaml`, `HANDOFF.md`, `skill/SKILL.md`, `examples/US-002.yaml`, `examples/US-039.yaml`, with the two examples to replace per product) and the page gate into `tools/page-gate/`. In the reference repo the kit lives under `DeliveryGuide/build-spec/`.
5. Fill `run.yaml`: product, release, fictional company, sandbox licenses and features, `sourceMode`, `sourceSheets` when sheets, allowed domains, `platformProfile`, status DRAFT.
6. Run `uv run --with pyyaml python3 DeliveryTemplate/check_template.py` before S1 and after template changes. While `runId` is TODO, a `../DeliveryGuide` reference is used when present; in a product run use `--reference <path>` for reference comparison, and non-template paths resolve against the new repo root (`build-spec/` from step 4). Templates always keep one EXAMPLE row; product rows are read from `DeliveryGuide/data/source/`, with `INFO: <name> pending stage` for stages not produced yet. With no reference it prints `INFO: no reference guide, headers taken from templates/` and checks template headers for presence and uniqueness only. Forbidden name scan runs on the new run folder too.
7. Work one stage at a time in order. Do not start the next stage until the gate after the current stage passes. Stop and ask the owner on missing access, missing official source, scope change or final escalation failure.

Plain language pass: at the end of S5 and S6, proposals are wording only, exact product labels and quoted text stay unchanged, abbreviations are spelled out at first use in each story or AC, the reviewer decides each edit by comparing old and new word by word, and build spec lines quoting changed text are synced in the same commit. See `rules.md`.

KPI note: `kpis.csv` and `dashboards.csv` match the final headers in `DeliveryGuide/data/source/`; the checker compares headers to DeliveryGuide when present and checks the EXAMPLE KPI and dashboard rows against the final KPI rules.
