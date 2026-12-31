# Brief review checklist

Use this before a brief goes to the executor, and again when its report comes back. It supports judgment; it does not replace it.

## Before sending a brief
0. Record first: each new owner decision gets a row in decisions.csv (next free DEC id, status Accepted, owner, date, one line). The brief lists the IDs it applies under decisions: and refers to them instead of explaining them again.
0a. One active work package per executor: confirm no other brief is active for that executor; move superseded briefs to done or archive and put a stop/supersede line in the new brief.
1. Decisions: list every owner decision made since the last brief, from chats, calls and notes. Each one appears in the brief, or the brief says why it does not.
2. Owner words: quote the owner's own words for each decision. Do not paraphrase a rule.
3. Exact edits: every change names the file, the row or column, the old value, the new value and the source.
4. Scope: only what was agreed. Anything extra is marked optional or removed. Include explicit scope and out_of_scope lists.
5. Required fields: check_brief.py must pass for run, base SHA, branch, PR title, priority, scope, out_of_scope, run_on (ide/thread/model/reasoning), skills, merge, edits, gates, acceptance, report, privacy, stop_and_report_if and decisions.
6. IDs: every story, acceptance criterion, screen, source and decision ID in the brief exists at the pinned commit.
7. Gates: the brief names the checks that must pass, including proof gate privacy scan and status cycle freshness. Changes land on main only through a pull request after all required checks pass. Any exception needs the owner's explicit authorization, quoted in the brief.
8. Stop conditions: the brief says what makes the executor stop and report instead of guessing.
9. Public safety: no credentials, no private paths, no owner names, no removed RAID paths, no live RAID detail and no tool or model names in template files.

## When the report comes back
0. The report starts with the block in run-report-template.md. If it does not, ask for it before reviewing.
0a. The brief and report are committed under runs/<run id>/.
0b. The handover uses the fixed block in handover-template.md and includes the privacy scan result.
1. Read the changed files themselves, not only the report.
2. Every decision listed before sending is visible in the result.
3. Counts in the report match the files.
4. Anything marked proposed, gap or skipped is listed for the owner.
5. Checks were run on the final tree, not an earlier one.
6. runs/status.csv has accurate brief_at, merged_at and cycle_minutes, and any merged predecessor row is fresh.

## How much review
Small fix (one file, no new decision): items 3, 5 and 6 only. Larger brief or any new decision: every item.
## Who checks what
1. Script: IDs exist, every new decision is cited, gates passed, counts match.
2. Cheap model with this checklist: does each edit match its decision.
3. Strong model or the owner: design, research, and any case where the checker or this list does not fit.

## When this checklist does not fit
Rules cover the cases we have already seen. When a case is new, or following a rule would give a wrong or odd result:
1. Stop and ask the owner. Do not force the case through a rule.
2. Record the case and the owner's decision.
3. Change a rule, a checker or this list only after the owner agrees.

A passing checker means the known rules hold. It does not mean the work is right. Keep one human read of every result.
