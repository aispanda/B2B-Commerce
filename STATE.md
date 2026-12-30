# Project state

Generated view from `runs/status.csv`, `DeliveryGuide/data/source/decisions.csv` and `raid/open.csv`.
Do not edit by hand. This is a view, not status; the source CSVs, GitHub and the open pull request are authoritative.

## Runs

7 run(s): done 7; 6 merged, 1 awaiting merge.

| Run | Result | Pull request | Base | Merge commit |
|---|---|---|---|---|
| WP-RAID-REGISTERS | done | 22 | 445a3e46 | pending |
| WP-VISIBILITY-REGISTERS | done | 21 | 61c0861d | 445a3e46 |
| WP-PROOF-GATE | done | 20 | 97899694 | 61c0861d |
| WP-RAID-COORDINATION | done | 19 | 3b128b7c | 97899694 |
| WP-STATUS-LAYOUT | done | 18 | 33c9538a | 3b128b7c |
| WP-OPERATING-MODEL | done | 17 | 387b3c05 | 33c9538a |
| WP-RUNS-DIAGNOSTICS | done | 16 | 125a128a | 387b3c05 |

## Decisions

39 decision(s): Accepted 24, Open 12, Superseded by DEC-004 2, Superseded by DEC-006 1.

Latest decisions:
- DEC-039 (2026-12-30, Accepted): Run status comes only from GitHub and the repo. A run opens its pull request first, titled with the run id, so an open pull request means...
- DEC-038 (2026-12-30, Accepted): Handoff files live in one shared folder per project with inbox, done (one folder per UTC day), handover and archive. File names are <UTC...
- DEC-037 (2026-12-30, Accepted): The operating model, brief template and RAID log live in the repo, so any agent can take over coordination from the repo alone.
- DEC-036 (2026-12-30, Accepted): Checkers print each finding in one shape: severity, code, target, message and fix.
- DEC-035 (2026-12-30, Accepted): Each run commits its brief and its run report under runs/<run id>/ in this repo, so the history stays with the work.

## Open RAID

- ISS-001 (issue): No Salesforce sandbox is available yet for build and test runs. Next: Owner arranges a sandbox; first pilot is JRN-08.
- RSK-001 (risk): Access to the current reviewer tool may end. Next: Keep rules checks and logs in the repo; test a replacement reviewer on the same brief.
- ISS-003 (issue): Screen registers incomplete beyond SCR-015; blocking task is verified register rows for remaining screens before full generation. Next: muse verifies Grok cart/checkout drafts; Duet validates design/source parts; executor adds approved rows by PR; owner decides checkout/payment questions.

## Next

- WP-RAID-REGISTERS: pull request 22 (done), awaiting merge.
- Open RAID items: ISS-001, RSK-001, ISS-003.
