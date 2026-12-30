# Proof gate

Executable B2B gate commands and full-history prerequisites are listed in [`DeliveryTemplate/role-gates.md`](../../DeliveryTemplate/role-gates.md). The generic gate contract is in the canonical Agent Relay Kit `templates/GATES.md`; this page describes the implementation of this repository's proof gate.

`tools/proof_gate.py` wraps the existing checkers in one read-only command:

- strict CSV parsing for `DeliveryGuide/data/source/*.csv` and `runs/status.csv`
- changed-file privacy scan for owner names and removed public RAID paths; known historical mentions are hashed in `known_privacy_mentions.txt` and new matches block
- `DeliveryTemplate/check_brief.py` for required brief fields (base SHA, branch, PR title, scope, out-of-scope, acceptance, report, privacy, priority) and active or changed run briefs, using the brief's committed date as the fixed decision cutoff
- `DeliveryTemplate/screen-spec/check_screens.py --root DeliveryGuide --mode publish`
- `DeliveryGuide/build-spec/check_spec.py` and `verify_quotes.py` for changed build specs; when source, acceptance or decision CSVs change, all build specs are checked against `known_build_spec_issues.txt` and only new findings block
- `DeliveryGuide/validate_guide.py`
- `tools/check_register_visibility.py` for top-level register arrays and missing-register fixtures
- `DeliveryTemplate/check_raid.py` for the private Drive RAID schema fixtures and blank templates; live RAID logs are never committed here
- `tools/status_cycle.py --check` (with `--freshness` when `--base` is supplied) for brief-to-merge cycle times, exact timestamps and post-merge status freshness
- `tools/generate_state.py --check` for drift in the generated `STATE.md`

Regenerate the state view with `python3 tools/generate_state.py --write`.

Run locally from the repository root:

```sh
uv run --with pyyaml==6.0.5 python3 tools/proof_gate.py
uv run --with pyyaml==6.0.5 python3 tools/proof_gate.py --base origin/main
uv run --with pyyaml==6.0.5 python3 tools/proof_gate.py --self-test
```

`--self-test` runs the seeded failure fixtures under `fixtures/` and passes only when every
seeded fault is rejected with its expected diagnostic, including missing brief fields, owner-name
and removed-RAID-path leaks, and stale post-merge status.
The workflow `.github/workflows/proof-gate.yml` runs the self-test and the gate on every pull request
using the pinned dependency in `requirements.txt`.

`known_privacy_mentions.txt` stores only rule, path, line hash and count for accepted historical
mentions; never put an owner name or removed path in it. Update the baseline only when the owner
or coordinator accepts an existing mention, then rerun the proof gate.

For status cycle fields and post-merge freshness, run `python3 tools/status_cycle.py --write` as
the first edit of each run, then `python3 tools/generate_state.py --write`.
