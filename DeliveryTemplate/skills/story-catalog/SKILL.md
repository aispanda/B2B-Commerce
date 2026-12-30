---
name: story-catalog
description: Use for stage S5 to turn an owner approved capability slice into DRAFT user stories in stories.csv, with trace links and coverage gaps reported. Acceptance criteria are written next with acceptance-criteria.
---
# Story catalog (S5)

## Inputs
- `runs/<RUN_ID>/brief.md` with stage id, capability ids, decision ids, batch size, one `Slot:` line per story, and the exact line `Slice approved by owner: yes`.
- `runs/<RUN_ID>/doc-excerpts.md`; rows for the slice only (stages, personas, capabilities, screens, decisions).
- `examples.md` in this folder.

## Definitions (quoted from working-rules.md)
- Capability: something a persona can do or a business outcome the business gets, named in business words. Test: a business owner would ask for it by that name.
- Story: a persona's business goal. asA names a business role; iWant and soThat contain no platform mechanism.
- AC: behavior a persona can observe (what they see, can or cannot do). Setup and configuration steps belong in Given, never as the thing tested.
- Enabler: the platform mechanism, setup, integration, test tooling, deploy step or NFR that makes a capability work. Goes to enablers.csv, later build specs. Never a capability, story or journey step.
- Every brief states: business framing only; technical mechanisms go to enablers.

## Stop if
- The brief lacks any required line, a decision is missing or not Accepted, or a capability, persona or screen id does not resolve.

## Steps
1. Default one story per capability. Split only when the persona or outcome is materially different. Merge when two stories would share the same acceptance criteria.
2. Fill the template header: id (next unused `US-NNN`, never a deleted id), title, stageId, capabilityIds, screenIds (blank for admin or background work), personaId, asA (clause after "As", with its article), iWant (starts with "to "), soThat (no full stop), scope, outOfScope (repeat capability limits), route, requirementSource (one Accepted `DEC-NNN`), applicability, evidenceStatus Candidate, verificationStatus NOT RUN, status DRAFT, statusReason `ACs not written yet`.
   Status is the closed list `DRAFT` | `READY TO DESIGN` | `READY TO BUILD` | `BLOCKED` | `BUILT` | `TESTED`. Later runs set it from build-spec existence, quotes, decisions and runs; new stories start DRAFT. `statusReason` rules: one blocker only, under 60 characters, starts with what is missing or who it waits on, ID where one exists, no sentences or explanations. Good: `No build spec yet`, `Waiting on DEC-020`, `Source quotes not added`, `Source gap: draft note`. Bad: anything with `because`, more than one blocker, or restating the story.
3. Preferred low model path, when `scripts/scaffold_story_draft.py` and `scripts/apply_story_draft.py` exist: run the scaffold, replace each `FILL` with prose and change nothing else, dry run apply, then apply with `--write`.
4. Every in scope capability in the slice has a story. A capability without one blocks the gate: report it and stop. Only the owner clears it, by an Accepted decision that changes its disposition, or by a new source. Never invent a decision.
5. Cover standard reporting and analytics. A missing official page is a named gap the owner must accept by decision before the gate.
6. Delete a wrong story outright; do not keep Deferred rows.
7. Run `check_template.py`; in a guide repo also the exporter and `validate_guide.py --gaps warn`.

## Done when
- Zero FAIL; the hand over lists new story ids, gaps and open questions. Then run plain-language-pass.
