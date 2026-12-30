# Project state

Generated view from `runs/status.csv` and `DeliveryGuide/data/source/decisions.csv`.
Do not edit by hand. This is a view, not status; the source CSVs, GitHub and the open pull request are authoritative.

## Runs

15 run(s): done 15; 14 merged, 1 awaiting merge.

Cycle time (brief to merge): 14 row(s), average 29.2 min.

| Run | Result | Pull request | Base | Merge commit | Cycle (min) |
|---|---|---|---|---|---|
| WP-STORYBOOK-SALESFORCE-TOKENS-VISUAL-FIX | done | <this pull request number> | 142d7006 | pending | - |
| WP-TRACKER-TEMPLATE | done | 32 | dde200eb | 142d7006 | 3.0 |
| WP-LWR-TOKEN-ALIGNMENT | done | 30 | 933b5658 | 0a9c5faa | 2.2 |
| WP-ROLE-RULES | done | 29 | 98a8ea23 | 933b5658 | 102.9 |
| WP-BORDER-CONTRAST | done | 27 | e5db2d2e | cb44f98a | 9.2 |
| WP-GENERATOR-FIXES | done | 26 | 28dd0a47 | e5db2d2e | 1.5 |
| WP-PIPELINE-FOCUS | done | 25 | dc23b17f | 28dd0a47 | 1.8 |
| WP-RAID-PRIVATE | done | 24 | 68f5abbd | dc23b17f | 1.3 |
| WP-RAID-REGISTERS | done | 22 | 445a3e46 | 68f5abbd | 1.6 |
| WP-VISIBILITY-REGISTERS | done | 21 | 61c0861d | 445a3e46 | 1.4 |
| WP-PROOF-GATE | done | 20 | 97899694 | 61c0861d | 278.2 |
| WP-RAID-COORDINATION | done | 19 | 3b128b7c | 97899694 | 1.3 |
| WP-STATUS-LAYOUT | done | 18 | 33c9538a | 3b128b7c | 1.4 |
| WP-OPERATING-MODEL | done | 17 | 387b3c05 | 33c9538a | 1.6 |
| WP-RUNS-DIAGNOSTICS | done | 16 | 125a128a | 387b3c05 | 1.4 |

## Decisions

39 decision(s): Accepted 24, Open 12, Superseded by DEC-004 2, Superseded by DEC-006 1.

Latest decisions:
- DEC-039 (2026-12-30, Accepted): Run status comes only from GitHub and the repo. A run opens its pull request first, titled with the run id, so an open pull request means...
- DEC-038 (2026-12-30, Accepted): Handoff files live in one shared folder per project with inbox, done (one folder per UTC day), handover and archive. File names are <UTC...
- DEC-037 (2026-12-30, Accepted): The operating model, brief template and RAID log live in the repo, so any agent can take over coordination from the repo alone.
- DEC-036 (2026-12-30, Accepted): Checkers print each finding in one shape: severity, code, target, message and fix.
- DEC-035 (2026-12-30, Accepted): Each run commits its brief and its run report under runs/<run id>/ in this repo, so the history stays with the work.

## RAID

Private Google Drive project log; not mirrored in this public repository.

## Next

- WP-STORYBOOK-SALESFORCE-TOKENS-VISUAL-FIX: pull request <this pull request number> (done), awaiting merge.
