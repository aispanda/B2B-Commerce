---
name: acceptance-criteria
description: Use for stage S6 to write Gherkin acceptance criteria rows in acceptance-criteria.csv for stories from S5, each traced to cited official sources.
---
# Acceptance criteria (S6)

## Inputs
- The slice's story rows, their capability and screen rows, docsources.csv, and doc-excerpts.md blocks for the cited sources.
- `gherkin-rules.md` in this folder.

## Definitions (quoted from working-rules.md)
- Capability: something a persona can do or a business outcome the business gets, named in business words. Test: a business owner would ask for it by that name.
- Story: a persona's business goal. asA names a business role; iWant and soThat contain no platform mechanism.
- AC: behavior a persona can observe (what they see, can or cannot do). AC format is As a / Given / When / Then; personaId names who acts in the When; default is the story persona; another persona is allowed when executing the story needs it. Setup and configuration steps belong in Given, never as the thing tested.
- Enabler: the platform mechanism, setup, integration, test tooling, deploy step or NFR that makes a capability work. Goes to enablers.csv, later build specs. Never a capability, story or journey step.
- Every brief states: business framing only; technical mechanisms go to enablers.

## Steps
1. Write 2 to 5 criteria per capability per persona in the story with at least one Positive (a merged story with multiple capabilities or personas may exceed 5 in total). This count is a hard rule; a gap never waives it.
2. Negative, Permission, Failure and Boundary only where a cited excerpt supports one; otherwise list a named gap and still meet the count with Positive or Boundary criteria. Empty states are Positive. Boundary numbers come only from capability limits.
3. Fill the template header: id `<storyId>-AC-NN`, storyId, personaId, type, tags (lowercase `@<type>` plus option tags when the run uses them), scenario, given, when, then, expectedResult, sourceIds, verificationStatus NOT RUN, status. personaId is the AC's As a: it names the persona who acts in the When, defaults to the story persona, and may be another persona when executing the story needs one. AC format is As a / Given / When / Then.
4. One When per criterion. Several Given or Then clauses joined with ` | `; no empty parts.
5. expectedResult names what a tester should see: a record field, a page state or an API result. Never quoted error text. Source justification belongs in build-spec `sourceQuotes`, not here.
6. sourceIds are active sources in the story's capability and screen source union.
7. Run `check_template.py`; in a guide repo also the exporter and validator. Then run plain-language-pass.

## Done when
- Zero FAIL; every story has 2 to 5 criteria per capability per persona with at least one Positive.
