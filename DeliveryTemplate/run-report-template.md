# Run report template

Start every run report with this block. Keep each value to one line. Write none where nothing applies.

```
run: <brief id, and any addenda applied>
result: done | blocked | stopped
base: <commit the run started from>
merged: pull request <number>, or not merged. The merge commit is recorded in runs/status.csv by the next run.
decisions applied: <DEC ids>
changed: <files, one per line>
counts: <before and after for anything the brief counts>
checks: <each gate and its result>
skipped or proposed: <items left for the owner>
stopped on: <the stop condition met, or none>
mirror: <folder with the run record>
```

Notes go after the block, only for something the block cannot hold.

Commit the brief and this report under runs/<run id>/ in the same pull request. Return the handover using the fixed block in handover-template.md.
