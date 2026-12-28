# Delivery rules

One line per carried rule with its origin. Rules with no origin are not added.

| Rule | Origin |
|---|---|
| Each story has 2 to 5 acceptance criteria with at least one Positive. | `DeliveryGuide/validate_guide.py` story AC count check |
| Every capability, story, AC and source backed row cites at least one active official source in sourceIds; URLs live in sources.csv only, except data-entities sourceUrl on the allowlist. | `DeliveryGuide/validate_guide.py` sourceId and URL checks; `DeliveryGuide/README.md` Source of truth |
| Negative, Permission, Failure and Boundary ACs only where a cited excerpt supports one; otherwise record a named gap. | `DeliveryGuide/validate_guide.py` acceptance criteria checks; `DeliveryGuide/README.md` Build specs |
| Empty states are Positive ACs. | `DeliveryGuide/data/source/acceptance-criteria.csv` US-002-AC-04; template-1 T05 |
| Stay standard: reuse standard Salesforce objects and features before custom; custom only if unavoidable, marked [OPEN] and (candidate). | `DeliveryGuide/AGENTS.md`; `DeliveryGuide/README.md` Source of truth |
| Delete wrong stories; do not keep Deferred clutter. | template-1 T05 |
| Targets are TODO when fictional; baseline and target stay TODO in the public build. | template-1 T05; KPI-1 brief |
| Fictional company only; never a real client or legacy name. | `DeliveryGuide/data/source/decisions.csv` DEC-002; template-1 plan review P07 |
| Stories and ACs stay DRAFT or NOT RUN: evidenceStatus Documented or Candidate and verificationStatus NOT RUN until sandbox verification. | `DeliveryGuide/AGENTS.md`; `DeliveryGuide/validate_guide.py` vocabularies |
| Journeys are the process flow: ordered journey-steps describe the flow, every active story maps to a step, and each step is one Positive or Boundary AC. | `DeliveryGuide/README.md` Source of truth journeys rows; `DeliveryGuide/validate_guide.py` journey checks |
| Links are stored once on the child side; reverse links and coverage are generated. | `DeliveryGuide/AGENTS.md`; `DeliveryGuide/README.md` Source of truth |
| Builder never marks its own checks PASS; tester label differs from builder; sandbox lock, pre run reset and escalation ladder apply. | `DeliveryGuide/build-spec/ORCHESTRATION.md` Gates, sandbox lock, handoff |
| No credentials, tokens, org IDs, emails, private paths, assistant or model names; role labels A to F only. | `DeliveryGuide/build-spec/HANDOFF.md` Hard rules; `DeliveryGuide/build-spec/ORCHESTRATION.md` roles |
| No invented API names, ids, flows, fields or URLs; unknown is TODO plus an open question. | `DeliveryGuide/build-spec/HANDOFF.md` Hard rules |
