---
name: e2e-script-author
description: Use for stage S10 to write one end to end journey script YAML per journey from the journey steps and their acceptance criteria.
---
# E2E script author (S10)

## Inputs
- journeys.csv and journey-steps.csv rows for one journey, the step criteria, `build-spec/e2e/e2e-journey.template.yaml`, and the build specs of the journey's stories.

## Steps
1. Copy the template; keep its keys and order.
2. Journey level: journeyId, name, status DRAFT; prerequisiteStories (stories a step depends on that this journey does not build); users (every alias a step uses, each with fromStory whose testData.users holds it); setup (create, reset, state, provides); run (order, stopOnFail, buildBeforeCheck); teardown.
3. Steps in stepNo order, same stepNo, storyId and acId as journey-steps.csv. Each step: actor (an alias from users, matching the check's asUser), uses, carries, evidence.
4. `uses` lists only keys from setup.provides or an earlier step's carries. A final step carries nothing.
5. Use only ids that exist in the source CSVs and build specs.
6. Run `python3 build-spec/check_e2e.py <script>` and the dry run. Zero errors and zero warnings; the orchestrator reruns both strict.

## Never
- Run live. Live runs are S11, by the e2e tester, under the sandbox lock.
