---
name: repo-setup
description: Use for stage S0 to set up a new product repository with the licence, security, scan and dependency files and the owner's GitHub settings checklist before S1.
---
# Repo setup (S0)

## Inputs
- `DeliveryTemplate/repo-setup/` and `run.yaml`.

## Steps
1. Follow the S0 rules in `pipeline.yaml` exactly: copy the repo-setup files to the new repo root, replace the holders, add the README Disclaimer snippet.
2. Run `python3 tools/check_repo_files.py`.
3. Give the owner `repo-setup/CHECKLIST.md` as a list; the owner turns on each GitHub setting and confirms.

## Done when
- `check_repo_files.py` PASS and the owner confirms the checklist.

## Never
- Change repository settings yourself or store secrets in the repo.
- Write team size or one person wording in public files.
