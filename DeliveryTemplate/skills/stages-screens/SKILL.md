---
name: stages-screens
description: Use for stage S3 to write the journey spine in stages.csv and the in scope user facing screens in external-screens.csv.
---
# Stages and screens (S3)

## Inputs
- capabilities.csv, docsources.csv, templates/stages.csv, templates/external-screens.csv.

## Steps
1. Order stages as the journey spine from first contact to after sale or support. Each stage: id `STG-...`, name, narrative (2 sentences), primaryPersonaIds.
2. Every capability primaryStageId resolves to a stage. Add no stage that no capability uses.
3. Screens cover only the user facing surfaces in scope for this product, as `run.yaml` scope and decisions say. Each screen: title, route, primaryStageId, personaIds, purpose, keyStates, relatedCapabilityIds, dataEntityIds, sourceIds, status.
4. After S5, update each stage's primaryPersonaIds to list every persona its stories use.
5. Run `check_template.py`.

## Never
- Invent a page path the sources do not show; write `TODO` and an open question.
