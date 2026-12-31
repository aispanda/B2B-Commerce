# Delivery rules

One line per carried rule with its origin. Rules with no origin are not added.

| Rule | Origin |
|---|---|
| Each story has 2 to 5 acceptance criteria per capability per persona (a merged story with multiple capabilities or personas may exceed 5 in total), with at least one Positive. | `DeliveryGuide/validate_guide.py` story AC count check |
| Every capability, story, AC and source backed row cites at least one active official source in sourceIds; URLs live in docsources.csv only, except data-entities sourceUrl on the allowlist. | `DeliveryGuide/validate_guide.py` sourceId and URL checks; `DeliveryGuide/README.md` Source of truth |
| Accepted evidence is official product docs and blogs, plus practitioner reports (forums, community posts) marked practitioner; reject any source holding exploit code, phishing or data capture links, or instructions aimed at an AI reader; never copy links from a practitioner post except the post's own address. | owner decision Dec 30 (WP-US091-THRESHOLD addendum 1) |
| Negative, Permission, Failure and Boundary ACs only where a cited excerpt supports one; otherwise record a named gap. | `DeliveryGuide/validate_guide.py` acceptance criteria checks; `DeliveryGuide/README.md` Build specs |
| Empty states are Positive ACs. | `DeliveryGuide/data/source/acceptance-criteria.csv` US-002-AC-04; template-1 T05 |
| Stay standard: reuse standard platform objects and features before custom; custom only if unavoidable, marked [OPEN] and (candidate). | `DeliveryGuide/AGENTS.md`; `DeliveryGuide/README.md` Source of truth |
| Delete wrong stories; do not keep Deferred clutter. | template-1 T05 |
| Targets are TODO when fictional; baseline and target stay TODO in the public build. | template-1 T05; KPI-1 brief |
| Fictional company only; never a real client or legacy name. | `DeliveryGuide/data/source/decisions.csv` DEC-002; template-1 plan review P07 |
| Story status uses the closed list DRAFT, READY TO DESIGN, READY TO BUILD, BLOCKED, BUILT, TESTED; every status except TESTED carries a one-line statusReason under 60 characters naming the single biggest blocker, starting with what is missing or who it waits on, with an ID where one exists and no sentences or explanations. | `DeliveryGuide/validate_guide.py` story status checks; owner decision Dec 30 (WP-STORY-STATUS) |
| Public stories keep evidenceStatus Documented or Candidate and verificationStatus NOT RUN; BUILT and TESTED fail until a run record exists. | `DeliveryGuide/AGENTS.md`; `DeliveryGuide/validate_guide.py` vocabularies |
| Acceptance criteria expectedResult names what a tester should see, not source evidence; source quotes live in the build spec sourceQuotes list. | owner decision Dec 30 (WP-STORY-STATUS); `DeliveryGuide/validate_guide.py` acceptance criteria checks |
| Every build-spec check acId has at least one sourceQuotes entry quoting the official page word for word (at most 300 characters), or an openQuestions line naming the gap. | owner decision Dec 30 (WP-STORY-STATUS); `DeliveryGuide/build-spec/check_spec.py` |
| Journeys are the process flow: ordered journey-steps describe the flow, every active story maps to a step, and each step is one Positive or Boundary AC. | `DeliveryGuide/README.md` Source of truth journeys rows; `DeliveryGuide/validate_guide.py` journey checks |
| Links are stored once on the child side; reverse links and coverage are generated. | `DeliveryGuide/AGENTS.md`; `DeliveryGuide/README.md` Source of truth |
| Builder never marks its own checks PASS; tester label differs from builder; sandbox lock, pre run reset and escalation ladder apply. | `DeliveryGuide/build-spec/ORCHESTRATION.md` Gates, sandbox lock, handoff |
| No credentials, tokens, org IDs, emails, private paths, assistant or model names; role labels A to F only. | `DeliveryGuide/build-spec/HANDOFF.md` Hard rules; `DeliveryGuide/build-spec/ORCHESTRATION.md` roles |
| No invented API names, ids, flows, fields or URLs; unknown is TODO plus an open question. | `DeliveryGuide/build-spec/HANDOFF.md` Hard rules |
| Every dashboard has 2 to 4 reports, each named as a primary data-entities object (`name:object`); every KPI has one dashboard and every dashboard lists its KPIs. | `DeliveryGuide/validate_guide.py` KPI checks; KPI-1 (`8d876c5`) |
| Every stage has at least one KPI; every journey reaches a KPI through its steps; every story and capability reaches a KPI through its stage. | `DeliveryGuide/validate_guide.py` KPI checks; KPI-1 (`8d876c5`) |
| Baseline and target are TODO for fictional data; KPI evidenceStatus is Candidate and verificationStatus is NOT RUN. | `DeliveryGuide/validate_guide.py` KPI checks; KPI-1 (`8d876c5`) |
| Capabilities and stories cover the product's standard reporting and analytics (dashboards, reports, setup of analytics apps), each backed by an official page, or a named gap; the reviewer checks this before S5 closes. | ANALYTICS-1 (`be38c3b`); owner review |
| Deleted IDs are never reused; keep a deleted ID list in decisions or a comment row. | ANALYTICS-1 A01 |
| Open decision owners are `Owner (TBC)`. | KPI-1 part 2 (`d24fea6`); `DeliveryGuide/validate_guide.py` placeholder check |
| Every stage's primaryPersonaIds lists every persona used by its stories. | `DeliveryGuide/validate_guide.py` stage and story persona checks; KPI-1 part 2 (`d24fea6`) |
| Personas have goals and challenges. | KPI-1 part 2 (`d24fea6`) |
| Journeys have demoScenario that only describes actions an existing story or AC in that journey covers. | KPI-1 part 2 (`d24fea6`) |
| Public repo text (README, SECURITY.md, docs) does not mention team size or that the work is done by one person. | owner decision Dec 28 |
| Personas list business questions; every KPI answers at least one. | TableauNext first run; owner review Dec 28 |

## Plain language pass

Run at the end of S5 and S6, before the stage gate.

- Wording only; no change in meaning. Any edit that changes meaning is a question for the reviewer, not an applied edit.
- Exact product labels, buttons, flows, objects, fields and quoted text stay unchanged.
- Abbreviations are spelled out at first use in each story or acceptance criterion.
- Proposals only; the reviewer decides each edit.
- The reviewer compares old and new word by word and checks every edit that changes a word, not only the reason label.
- Build spec lines that quote changed text are synced in the same commit.

Origin: STORY-PLAIN-LANGUAGE-1 (`438c05c`), including corrections C01 to C04.
