# Operating model

This page says how work moves between the owner, the reviewer and the executor. Any agent can take a role by reading this page and the files it links.

## Roles
- Owner: makes every decision. Talks with the reviewer; does not need to read briefs before they run.
- Reviewer: turns what the owner agreed into a brief, checks each report against the repo, and keeps the logs current.
- Executor: runs one brief, opens a pull request, merges only after all required checks pass, and returns a report.
Executors do not talk to each other. Everything they need is in the brief and the repo.

## The loop
1. The owner and reviewer agree a change in conversation. That conversation is the review.
2. The reviewer writes a brief from brief-template.yaml and checks it with check_brief.py and brief-review-checklist.md.
3. The executor runs it on a branch, opens a pull request and merges only when all required checks pass, with no bypass.
4. The executor commits the brief and report under runs/<run id>/ and starts the report with the block in run-report-template.md.
5. The reviewer reads the changed files, not only the report, and tells the owner the result.

## Logs
- Decisions: DeliveryGuide/data/source/decisions.csv. Only the owner's words create a decision.
- Risks, assumptions, issues and questions: raid/open.csv for open items, raid/closed.csv for closed ones. Read only the open file at the start of work. The blank templates are in DeliveryTemplate/raid/.
- When something comes up in conversation, the reviewer names it in one line and asks the owner whether to log it. Log only on a yes.
- When an item closes, move its row to raid/closed.csv with the date and what closed it (a pull request, commit or decision id).

## Checks
Scripts check what can be checked by rule. Where a rule does not fit the case, stop and ask the owner instead of guessing.
Checkers print each finding as: SEVERITY CODE TARGET: message | fix: one short action.

## Taking over
Read in this order: this page, raid/open.csv, the last three folders under runs/, then decisions.csv from the newest row back.
