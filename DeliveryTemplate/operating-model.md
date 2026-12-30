# Operating model

This page says how work moves between the owner, the reviewer and the executor. Any agent can take a role by reading this page and the files it links.

For multi-agent coordination, the five pipeline roles are owner, coordinator, reviewer, executor and parallel; read [role-rules.md](role-rules.md), which links the canonical public rules in Agent Relay Kit. Delivery stage roles remain in `agents/roles.yaml`. Executable B2B gate commands are in [role-gates.md](role-gates.md).

## Roles
- Owner: makes every decision. Talks with the reviewer; does not need to read briefs before they run.
- Reviewer: turns what the owner agreed into a brief, checks each report against the repo, and keeps the logs current.
- Executor: runs one active work package at a time, opens a pull request, merges only after all required checks pass, and returns a report.
Executors do not talk to each other. Everything they need is in the brief and the repo.

## The loop
1. The owner and reviewer agree a change in conversation. That conversation is the review.
2. The reviewer writes a brief from brief-template.yaml and checks it with check_brief.py and brief-review-checklist.md. The brief must state base SHA, branch, PR title, scope, out-of-scope, acceptance, report, privacy and priority.
3. Only one work package is active per executor at a time. Before another starts, the reviewer moves superseded briefs to done or archive and sends an explicit stop/supersede line; no executor works two active packages in parallel.
4. The executor opens a pull request titled with the run id as its first step, runs the brief on that branch, and merges only when all required checks pass, with no bypass. An open pull request means the run is in progress.
5. The executor commits the brief and report under runs/<run id>/ and starts the report with the block in run-report-template.md.
6. The executor returns the fixed handover block from handover-template.md.
7. The reviewer reads the changed files, not only the report, and tells the owner the result.

## Logs
- Decisions: DeliveryGuide/data/source/decisions.csv. Only the owner's words create a decision.
- Risks, assumptions, issues and questions: the private Google Drive project RAID log (`raid-open-private.csv` and `raid-closed-private.csv`). Do not commit the RAID log to this public repo; public files and reports may contain only sanitized status. The blank schema templates are in DeliveryTemplate/raid/.
- When something comes up in conversation, the reviewer names it in one line and asks the owner whether to log it. Log only on a yes.
- When an item closes, move its row in the private Drive closed CSV with the date and what closed it (a pull request, commit or decision id).
- For issue and risk rows in the private Drive log, fill blockingTask, nextOwner, unblockCondition and linkedWork. Set decisionNeeded to none or owner decision: ... . Capture the blocking task and responsible next-step owner in those fields where it matters.

## Checks
Scripts check what can be checked by rule. Where a rule does not fit the case, stop and ask the owner instead of guessing.
Checkers print each finding as: SEVERITY CODE TARGET: message | fix: one short action.
The proof gate scans changed files for owner names and removed public RAID paths, against a hashed baseline of known mentions; a new match fails unless the baseline is deliberately updated.
`proof_gate.py --self-test` runs fixtures for missing brief fields and seeded privacy leaks.

## Status
GitHub and this repo are the only sources of status. An open pull request titled with a run id is a run in progress; merged is done; closed without merging is stopped. runs/status.csv records every run with result, pull request, base, merge commit, brief_at, merged_at and cycle_minutes. Local mirrors, state files and chat messages are not status.
Cycle time is measured from the first commit that adds runs/<run id>/brief.yaml to the merge commit, in minutes rounded to one decimal.
Post-merge freshness: as the first edit of each run, run `python3 tools/status_cycle.py --write` to fill a merged predecessor's missing merge commit, timestamps and cycle time, then `python3 tools/generate_state.py --write`. The proof gate runs `tools/status_cycle.py --check --freshness` on pull requests, so a stale merged row fails until its status row is synced. On main, `--check` validates filled values without failing the push for the just-merged run before the next run's first edit.
The executor clones fresh for each run. No standing local clone is required, and no local service is required for coordination.

## Handoff folder
Briefs, reports and handovers pass through one shared folder per project with four subfolders: inbox (waiting to be handled), done (one folder per UTC day), handover (packs and documents) and archive (superseded files).
File names are <UTC time>_<from>-to-<to>_<subject>, with roles, never tool names. Example: 20261230T0545Z_reviewer-to-executor_wp-operating-model.yaml. Use any-agent as the receiver when everyone should read it.
Read only file names first. Open a file only when it is addressed to your role or to any-agent, and move it to done once you have handled it, so the inbox only ever holds unhandled work.
Handovers use the fixed block in handover-template.md.

## Taking over
Read STATE.md first as a generated view of status and decisions. The source CSVs, the open pull request and this repo remain authoritative; the private Google Drive project RAID log is not mirrored here.
Read in this order: this page, the private Drive RAID open log, runs/status.csv and any open pull request, the last three folders under runs/, then decisions.csv from the newest row back.
