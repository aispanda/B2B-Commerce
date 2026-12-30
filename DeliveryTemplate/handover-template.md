# Handover template

Use this fixed block for role-to-role handovers. Keep one line per value, write none where nothing applies, and keep role labels only. Do not include credentials, private paths, removed RAID paths, owner names or live RAID details.

```
From: <role> To: <role>
Subject: <run id or topic> complete; <short outcome>
Date: <YYYY-MM-DD>

PR: <url or none>
Merge commit: <sha or not merged>
Base: <sha>
Deleted: <paths or none>
Changed:
- <path>
Checks:
- <gate>: <PASS|FAIL|SKIPPED> <short evidence>
Privacy scan: <result>
Remaining risks:
- <item or none>
Next owner: <role or none>
caught_by: <who or none>
```

For executor handovers, attach proof: pull request, merge commit, deleted files, checks, privacy scan and any remaining public mentions. Do not paste private CSV rows or private Drive identifiers.
