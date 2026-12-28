---
name: plain-language-pass
description: Use at the end of S5 and S6 to propose wording only edits to stories and acceptance criteria; the reviewer decides each edit.
---
# Plain language pass

## Steps
1. Propose edits as rows: file, rowId, field, old, new, reason. Write them to `runs/<RUN_ID>/edits.yaml`; do not apply.
2. Wording only. Any edit that may change meaning becomes a question, not an edit.
3. Keep exact product labels, buttons, flows, objects, fields and quoted text unchanged.
4. Spell out abbreviations at first use in each story or criterion.
5. After the reviewer decides, apply accepted edits only, and sync any build spec line that quotes changed text in the same commit.

## Reviewer check
Compare old and new word by word for every edit, not only the reason label. Reject any edit that changes who, what, when, how many or whether.
