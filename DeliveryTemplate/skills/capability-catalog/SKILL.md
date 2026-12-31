---
name: capability-catalog
description: Use for stage S2 to build or revise capabilities.csv and data-entities.csv from recorded official sources, one bounded slice at a time. Not for stories or acceptance criteria.
---
# Capability catalog (S2)

## Inputs
- `runs/<RUN_ID>/brief.md`: stage id, capability ids or family, decision ids, batch size and the exact line `Slice approved by owner: yes`. STOP if any is missing.
- `runs/<RUN_ID>/doc-excerpts.md`: excerpts for the cited sources. No live fetching during this skill.
- docsources.csv, decisions.csv, and only the rows for the brief's stage.

## Definitions (quoted from working-rules.md)
- Capability: something a persona can do or a business outcome the business gets, named in business words. Test: a business owner would ask for it by that name.
- Story: a persona's business goal. asA names a business role; iWant and soThat contain no platform mechanism.
- AC: behavior a persona can observe (what they see, can or cannot do). Setup and configuration steps belong in Given, never as the thing tested.
- Enabler: the platform mechanism, setup, integration, test tooling, deploy step or NFR that makes a capability work. Goes to enablers.csv, later build specs. Never a capability, story or journey step.
- Every brief states: business framing only; technical mechanisms go to enablers.

## Steps
1. Work one family or stage at a time; at most the brief's batch size (default 15).
2. For each capability keep a stable `CAP-NNN` and fill the template header: name, primaryStageId, route, whatItDoes, prerequisites, limits, relatedObjects, sourceIds, disposition, reason, decisionId, evidenceStatus, verificationStatus.
3. Every capability cites at least one active source. Older seed rows stay `Candidate` until an official page backs them.
4. relatedObjects lists standard objects only; any custom name ends `(candidate)` with an `[OPEN]` reason.
5. Non in scope rows need a reason or decisionId.
6. Cover the product's standard reporting and analytics, or record a named gap.
7. Data entities: name, apiName, classification, role, meaning, sourceIds, status; sourceUrl only from official object reference pages.
8. Leave in scope capabilities without stories as visible gaps for S5.
9. Run `check_template.py` and, in a guide repo, `export_delivery_guide.py` then `validate_guide.py --gaps warn`.

## Done when
- Zero FAIL; changed rows, sources used and gaps are listed in the hand over report.
