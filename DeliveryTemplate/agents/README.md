# Agents and skills

One model neutral set for every product run, from intake to deploy. Roles are in `roles.yaml`; how each role does its work is in `../skills/<name>/SKILL.md`; scripts decide pass or fail.

## Pipeline roles and stage roles

The five pipeline roles are defined by the canonical rules linked from [`../role-rules.md`](../role-rules.md). `roles.yaml` remains the single source for delivery stage roles and assignments. Map the pipeline roles to the existing stage roles as follows:

| Pipeline role | Existing stage role mapping |
|---|---|
| owner | Human owner; no stage role |
| coordinator | `orch` for run planning and dispatch; `reviewer` for content review at brief stage |
| reviewer | `reviewer` |
| executor | `author`, `spec-author` and `builder` when executing assigned run work; open a PR as executor |
| parallel | Any stage author or reviewer assigned report-only draft, audit, second opinion or PR findings |

## Layout

| Path | What it is |
|---|---|
| `roles.yaml` | The only source for roles: label (Agentic IDE A to F), level, stages, skills, tools, inputs, outputs, never. |
| `render_agents.py` | Writes each role as an agent file in two common frontmatter shapes, plus one combined AGENTS file. |
| `check_agents.py` | Checks roles against `pipeline.yaml` and the skill folders. Run after any change. |
| `../skills/_shared/working-rules.md` | Rules every role reads once. |
| `../skills/<name>/SKILL.md` | One skill per stage task, each under 6000 characters so a 32k to 64k context model can hold it with its inputs. |

## Stage map

| Stage | Skill | Role | Gate script |
|---|---|---|---|
| Intake | run-intake | orch | check_template.py |
| S0 | repo-setup | orch | check_repo_files.py |
| S1 | source-research | author | check_template.py |
| S2 | capability-catalog | author | check_template.py, validate_guide.py |
| S3 | stages-screens | author | check_template.py |
| S4 | personas | author | check_template.py |
| S5 | story-catalog, plain-language-pass | author | check_template.py, validate_guide.py |
| S6 | acceptance-criteria, plain-language-pass | author | check_template.py, validate_guide.py |
| S7 | journeys | author | check_template.py |
| S8 | kpis-dashboards | author | check_template.py |
| S9 | build-spec-author | spec-author | check_spec.py |
| S10 | e2e-script-author | spec-author | check_e2e.py and dry run |
| S11 | orchestrate, build-story, unit-test, e2e-run, escalate | orch, builder, unit-tester, e2e-tester, escalation | gates G0 to G5 |
| S1 to S10 gates | stage-review | reviewer | review.yaml verdict |

## Levels, not models

Roles name a level only: medium, high or frontier. Map levels to models in your own local config, never in the repo. The reviewer always runs under a different label from the author it reviews, and testers under a different label from the builder.

## Load the set in a tool

1. Run `uv run --with pyyaml python3 DeliveryTemplate/agents/check_agents.py`.
2. Run `uv run --with pyyaml python3 DeliveryTemplate/agents/render_agents.py --out <dir>`.
3. Pick the shape your agentic IDE reads (`mode-frontmatter` takes description and mode; `name-frontmatter` takes name and description; `AGENTS-roles.md` for tools that read one AGENTS file). Copy those files into that tool's agent folder, and the `skills/` folders into its skills folder, as that tool's own docs describe. Add the model per level in local config.
4. A tool that reads neither: paste the role file, then the skill file, as the first prompt.

## Tracker items

`run-intake` agrees a tool neutral work item field list with the owner (see `skills/run-intake/work-item-fields.md`). The pipeline CSVs stay the source of truth; any tracker mirrors them.
