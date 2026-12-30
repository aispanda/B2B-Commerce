# Runs

Each run has a folder named after its run id. It holds brief.yaml (the brief and any addenda, in order) and report.md (the run report, starting with the block in DeliveryTemplate/run-report-template.md).
Add the folder in the same pull request as the run's changes.
These files hold no local machine paths, no credentials, no owner names, no removed public RAID paths and no tool or model names.
runs/status.csv has one row per run: run, result (done or stopped), pull_request, base, merge_commit, brief_at, merged_at and cycle_minutes.
A run's first commit adds its own row with merge_commit, merged_at and cycle_minutes empty and fills in the previous row's merge_commit; run `python3 tools/status_cycle.py --write` and `python3 tools/generate_state.py --write` to fill brief_at, merged_at, cycle_minutes and the previous merge fresh from git history.
The proof gate runs `tools/status_cycle.py --check --freshness` on pull requests, so a merged predecessor with a missing merge commit fails until synced. On main, `--check` validates timestamps and cycle times without failing the just-merged run before the next run's first edit.
Cycle time is brief-to-merge: first commit adding runs/<run id>/brief.yaml to the merge commit, in minutes rounded to one decimal.
While a run is in progress, its open pull request titled with the run id is the status. Nothing outside GitHub and this repo is status.
