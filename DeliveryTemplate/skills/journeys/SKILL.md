---
name: journeys
description: Use for stage S7 to write journeys.csv and journey-steps.csv, the ordered process flow that every story maps into.
---
# Journeys (S7)

## Inputs
- stories, acceptance criteria, stages and personas rows.

## Steps
1. A journey is one persona's end to end path through stages. Each: id `JRN-NN`, name, personaId, narrative, storyIds in step order, demoScenario.
2. demoScenario only describes actions an existing story or criterion in that journey covers.
3. Steps: journeyId, stepNo (1, 2, 3 ...), stageId, storyId, acId, personaId, handoff (the record passed to the next step).
4. Each step uses one Positive or Boundary criterion of its story. The step persona must be allowed by the step's stage.
5. Every active story appears in at least one journey.
6. Run `check_template.py`.
