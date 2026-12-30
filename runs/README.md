# Runs

Each run has a folder named after its run id. It holds brief.yaml (the brief and any addenda, in order) and report.md (the run report, starting with the block in DeliveryTemplate/run-report-template.md).
Add the folder in the same pull request as the run's changes.
These files hold no local machine paths, no credentials and no tool or model names.
runs/status.csv has one row per run: run, result (done or stopped), pull_request, base and merge_commit.
A run's first commit adds its own row with merge_commit empty and fills in the previous row's merge_commit.
While a run is in progress, its open pull request titled with the run id is the status. Nothing outside GitHub and this repo is status.
