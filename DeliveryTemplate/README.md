# Delivery template

Use this template to plan a product delivery from source research through independent testing. The [ABC Med guide](../DeliveryGuide/README.md) shows how the team applied the method to a fictional business.

Stories carry a lifecycle status (`DRAFT`, `READY TO DESIGN`, `READY TO BUILD`, `BLOCKED`, `BUILT`, `TESTED`) and a short `statusReason`. An acceptance criterion reads As a / Given / When / Then and has its own persona. The acceptance criterion column formerly called `evidence` is `expectedResult`.

## Start a product run

1. Create a separate repository for the product. Copy this directory and complete [run.yaml](run.yaml), including the run ID, product, release, fictional company, sandbox needs, source mode, allowed domains and platform profile. Set the initial status to `DRAFT`.
2. Follow [repository setup](repo-setup/README.md). Copy the licence, security, workflow and check files into their matching locations. Replace the placeholders, update the reporting link and add the disclaimer. Have the owner confirm the [settings checklist](repo-setup/CHECKLIST.md).
3. Keep the example rows in [templates](templates/) unchanged. Use the headers to create product files under `DeliveryGuide/data/source/`. Keep the guide exporter, validator, page files and design assets with the new guide. Adapt the page labels in `ui-copy.csv` and regenerate the published files from the new data.
4. Choose a [platform profile](profiles/) and copy the [build kit](build-kit/) into `build-spec/` in the new repository. The [worked example](../DeliveryGuide/build-spec/) contains the specification and journey templates, checkers, runner and examples. Replace example requirements with the new product's requirements.
5. Run the [template check](check_template.py) before source research and after template changes. A run ID of `TODO` selects template mode. Set the run ID for a product run. Use `--reference` with a guide directory when comparing against a specific reference.
brief-review-checklist.md: checks a brief against agreed decisions before it is sent and after its report returns.
handover-template.md: fixed block for role-to-role handovers, including proof and privacy scan.
operating-model.md: roles, the one-active-work-package loop, complete brief checklist, logs, cycle-time freshness and how an agent takes over coordination. Briefs start from brief-template.yaml.

## Stage order and review

[The pipeline](pipeline.yaml) defines the inputs, outputs, owners and checks for each stage. Complete the current gate before starting the next stage. Use the [role definitions](agents/roles.yaml), [task instructions](skills/) and [shared rules](skills/_shared/working-rules.md) to divide the work.

1. **S0 sets up the repository.** The repository checks must pass and the owner must confirm the settings.
2. **S1 records sources and decisions.** Follow the [source research rules](sources-step.md) and obtain owner approval for the source scope.
3. **S2 identifies capabilities.** Describe the business outcome, record its sources and limits, and link technical enablers and data entities.
4. **S3 defines business stages and external screens.** Check that each capability belongs to a stage.
5. **S4 defines personas.** Resolve the people named by stages and screens.
6. **S5 writes stories.** Cover each capability in scope and link each story to an accepted requirement decision. Review reporting and analytics coverage.
7. **S6 writes acceptance criteria.** Give each story two to five criteria including a positive case. Record a gap when the cited material cannot support a proposed negative, permission, failure or boundary case.
8. **S7 assembles journeys.** Link each ordered step to a story, an eligible criterion, a persona and the record passed forward.
9. **S8 defines performance indicators and dashboards.** Check that each stage has a measure and that journeys reach measures through their steps.
10. **S9 prepares build specifications.** Write one specification per story with a check for every criterion. Each specification must pass with zero errors and zero warnings.
11. **S10 prepares end to end scripts.** Write one script per journey. Each script must pass with zero errors and zero warnings, and the dry run must exit successfully.
12. **S11 covers build, test, demonstration and deployment.** Pass G0 before building. Follow [the orchestration rules](build-kit/ORCHESTRATION.md) through G5. An independent tester must record evidence before a result can be marked `PASS`.

Stages S1 through S8 require both validation and review. At S5 and S6, review each proposed wording change against the original. Preserve product labels and quoted text, and update matching passages in build specifications in the same commit. See [rules.md](rules.md).

## Evidence and reuse

Keep untested behavior marked `NOT RUN`. A sandbox gives the team a place to test. The run results, screenshots and record links establish what the tester observed. Ask the owner about missing access, missing official sources or changes in scope before continuing affected work.

Content uses [CC BY 4.0](../LICENSE). Code uses the [MIT licence](../LICENSE-CODE).
