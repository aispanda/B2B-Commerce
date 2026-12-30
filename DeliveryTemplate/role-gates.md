# Executable B2B gates

Commands are run from the repository root unless stated otherwise. Every gate must exit 0 on pass and nonzero on failure. The generic gate contract is in the canonical [GATES.md template](https://github.com/aispanda/agent-relay-kit/blob/main/templates/GATES.md).

## Full history and run start

- Full clone check: `git rev-parse --is-shallow-repository` must print `false`.
- Before the first task edit in a full clone, sync the run status and generated state:

```sh
python3 tools/status_cycle.py --write
python3 tools/generate_state.py --write
```

## Proof and validation

```sh
uv run --with pyyaml==6.0.5 python3 tools/proof_gate.py --self-test
uv run --with pyyaml==6.0.5 python3 tools/proof_gate.py --base origin/main
python3 DeliveryGuide/validate_guide.py
python3 DeliveryTemplate/screen-spec/check_screens.py --root DeliveryTemplate/screen-spec/examples
python3 DeliveryTemplate/screen-spec/check_screens.py --root DeliveryGuide --mode publish
python3 DeliveryTemplate/check_template.py
python3 DeliveryTemplate/check_template.py --reference DeliveryGuide
uv run --with pyyaml python3 DeliveryTemplate/agents/check_agents.py
python3 tools/check_repo_files.py
```

## Guide regeneration and page gate

```sh
(cd DeliveryGuide && python3 export_delivery_guide.py)
```

Then rerun `validate_guide.py`, the screen-spec checks and the page gate:

```sh
cd tools/page-gate
node check_pages.mjs ../../DeliveryGuide
```

## Data checks

- Strict CSV parse for every changed CSV: every row has the same column count as its header.
- ID check against current main, deleted-ID records, open PRs and open drafts; never reuse a deleted ID or call an ID free without the check output.
- Do not commit private Drive identifiers as evidence.
- Privacy scan: the proof gate scans changed files; run it before any handover upload and keep hashed terms out of plain or split text.

## Preview repository

The preview repository publishes its own executable gates in `GATES.md` at its repository root. Its browser/runtime command `npm test` builds Storybook and runs Playwright over every story with play assertions and axe checks.
