# Proof gate

`tools/proof_gate.py` wraps the existing checkers in one read-only command:

- strict CSV parsing for `DeliveryGuide/data/source/*.csv`, `raid/*.csv` and `runs/status.csv`
- `DeliveryTemplate/check_brief.py` for active or changed run briefs
- `DeliveryTemplate/screen-spec/check_screens.py --root DeliveryGuide --mode publish`
- `DeliveryGuide/build-spec/check_spec.py` and `verify_quotes.py` for changed build specs
- `DeliveryGuide/validate_guide.py`
- `tools/generate_state.py --check` for drift in the generated `STATE.md`

Regenerate the state view with `python3 tools/generate_state.py --write`.

Run locally from the repository root:

```sh
uv run --with pyyaml python3 tools/proof_gate.py
uv run --with pyyaml python3 tools/proof_gate.py --base origin/main --since 2026-12-30
uv run --with pyyaml python3 tools/proof_gate.py --self-test
```

`--self-test` runs the seeded failure fixtures under `fixtures/` and passes only when every
seeded fault is rejected with its expected diagnostic. The workflow `.github/workflows/proof-gate.yml`
runs the self-test and the gate on every pull request.
