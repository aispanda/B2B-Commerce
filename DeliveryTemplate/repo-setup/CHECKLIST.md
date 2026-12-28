# Repo setup checklist

The owner enables and confirms each GitHub setting in the new repository before S0 closes.

## Repository files

- [ ] Copy `LICENSE`, `LICENSE-CODE`, `SECURITY.md`, `.github/workflows/security-scan.yml`, `.github/dependabot.yml` and `tools/check_repo_files.py` to the repository root.
- [ ] Replace the `TODO` copyright holder in `LICENSE-CODE`.
- [ ] Update the advisory link in `SECURITY.md` to the new repository.
- [ ] Add the README Disclaimer snippet with `<repo-name>` replaced by the repository name.
- [ ] `python3 tools/check_repo_files.py` passes.

## GitHub settings (owner)

- [ ] Secret scanning enabled.
- [ ] Push protection enabled.
- [ ] Dependabot alerts enabled.
- [ ] Dependabot security updates enabled.
- [ ] CodeQL default setup enabled for the repository languages.
- [ ] Private vulnerability reporting enabled.
- [ ] Ruleset `protect main` active on `main`: block branch deletion, block non-fast-forward pushes, require the `security-scan` status checks (`gitleaks`, `scorecard`, `dependency-review`, `file-check`) after the first scan run creates the check names, and allow the repository admin role to bypass.

## Scorecard expectation

OpenSSF Scorecard is expected to score low at first on code review, maintained (repository under 90 days), fuzzing, contributors, packaging and signed releases. Do not add text to `SECURITY.md` or `README.md` explaining this.
