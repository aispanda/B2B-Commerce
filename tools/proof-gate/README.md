# Proof gate

`tools/proof_gate.py` wraps the existing checkers in one read-only command:

- strict CSV parsing for `DeliveryGuide/data/source/*.csv` and `runs/status.csv`
- `DeliveryTemplate/check_brief.py` for active or changed run briefs, using the brief's committed date as the fixed decision cutoff
- `DeliveryTemplate/screen-spec/check_screens.py --root DeliveryGuide --mode publish`
- `DeliveryGuide/build-spec/check_spec.py` and `verify_quotes.py` for changed build specs; when source, acceptance or decision CSVs change, all build specs are checked against `known_build_spec_issues.txt` and only new findings block
- `DeliveryGuide/validate_guide.py`
- `tools/check_register_visibility.py` for top-level register arrays and missing-register fixtures
- `DeliveryTemplate/check_raid.py` for the private Drive RAID schema fixtures and blank templates; live RAID logs are never committed here
- `tools/generate_state.py --check` for drift in the generated `STATE.md`

Regenerate the state view with `python3 tools/generate_state.py --write`.

Run locally from the repository root:

```sh
uv run --with pyyaml==6.0.5 python3 tools/proof_gate.py
uv run --with pyyaml==6.0.5 python3 tools/proof_gate.py --base origin/main
uv run --with pyyaml==6.0.5 python3 tools/proof_gate.py --self-test
```

`--self-test` runs the seeded failure fixtures under `fixtures/` and passes only when every
seeded fault is rejected with its expected diagnostic. The workflow `.github/workflows/proof-gate.yml`
runs the self-test and the gate on every pull request using the pinned dependency in `requirements.txt`.
