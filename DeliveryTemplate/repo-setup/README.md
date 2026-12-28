# Repo setup files

Copy these files into the root of the new product repository at S0, before any sources or data are added:

| File | New repo path | Before use |
|---|---|---|
| `LICENSE` | `LICENSE` | Keep as is (content, CC BY 4.0). |
| `LICENSE-CODE` | `LICENSE-CODE` | Replace `TODO` in the copyright line with the repository owner. |
| `SECURITY.md` | `SECURITY.md` | Update the advisory link to the new repository. |
| `.github/workflows/security-scan.yml` | `.github/workflows/security-scan.yml` | Keep as is. |
| `.github/dependabot.yml` | `.github/dependabot.yml` | Keep as is; adjust directories if the new repo has no page gate. |
| `tools/check_repo_files.py` | `tools/check_repo_files.py` | Keep as is and run `python3 tools/check_repo_files.py`. |
| `CHECKLIST.md` | `repo-setup/CHECKLIST.md` | Owner enables and confirms each GitHub setting. |

## README Disclaimer snippet

Add this section to the new repository's root `README.md`, replacing `<repo-name>` with the repository name:

```markdown
## Disclaimer

<repo-name> is a fictional demo and learning resource. Company names, people and data are invented; it is not a real client project and not approved requirements. Nothing here has been run against a live Salesforce org unless a result file says so.

Provided as is, without warranty of any kind. You use it at your own risk and are responsible for reviewing, testing and securing anything you adopt. See LICENSE (content, CC BY 4.0) and LICENSE-CODE (code, MIT).

Security: every push is scanned for secrets and known vulnerabilities (see SECURITY.md). To report a problem, follow SECURITY.md.
```

## Gate

`python3 tools/check_repo_files.py` PASS and the owner confirms every item in `CHECKLIST.md` before S1 starts.
