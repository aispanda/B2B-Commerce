# RAID templates

The RAID log is private Google Drive project data, not a public repository file.
Do not copy live RAID rows into this repository. The blank CSV templates here show
the private Drive schema only; replace placeholders with role names.

For private Drive open rows: `id,type,statement,impact,owner,status,raised,next,blockingTask,nextOwner,unblockCondition,linkedWork,decisionNeeded`.
For private Drive closed rows: add `closed,closedBy` before the five schema fields.
For issue and risk rows, fill `blockingTask`, `nextOwner`, `unblockCondition` and `linkedWork`.
Set `decisionNeeded` to `none` or `owner decision: ...`.

Run `python3 DeliveryTemplate/check_raid.py --open <private-open-csv> --closed <private-closed-csv>`
on downloaded private copies.
