# Build specs

Shared rules: `build-profile.yaml`, read once per run. One YAML file per story, from `build-spec.template.yaml`, holding only what is unique to that story. Markdown is only for the why.

Run results go to `runs/<storyId>/run.jsonl`, one JSON record per attempt. Keep run logs, credentials, org IDs and review transcripts out of the public repo.

Rules for the builder:

1. Run preflight first. MCP fails, switch to CLI. CLI fails, stop.
2. Never guess a TODO. Log a blocker and stop that story.
3. Create test data and users only by script, and reset after.
4. A check script decides pass or fail, never the model.
5. Same error twice, climb the ladder.

## Contents

- `HANDOFF.md` — authoring handoff for the remaining stories and batch order.
- `build-profile.yaml` — shared target, preflight, tool order, escalation and safety rules.
- `build-spec.template.yaml` — required structure, including `sourceQuotes` for official page wording per checked `acId`; keep keys and order.
- `skill/SKILL.md` — how an agent writes one spec.
- `check_spec.py` — structural checker (`python3 -m pip install pyyaml` or `uv run --with pyyaml python3 check_spec.py ...`).
- `examples/` — two worked examples: `US-002.yaml` (cart) and `US-039.yaml` (managed RMA returns). Examples are frozen teaching copies; `build-specs/` is the source of truth.
- `build-specs/` — 53 story specs plus `progress.jsonl` and `REVIEW-LOG.md`.
- `e2e/` — end to end journey scripts: `e2e-journey.template.yaml` and one script per journey (`JRN-01.yaml` is the worked sample).
- `check_e2e.py` — checks a journey script against `journey-steps.csv` and the story specs.
- `run_e2e.py` — `--dry-run` checks a script, resolves each step's story checks and writes `runs/<journeyId>/<runId>/results.yaml` (gitignored) in the shape of `e2e/results.template.yaml`. Live mode waits for the sandbox.

## Check

From the repository root:

```bash
python3 DeliveryGuide/build-spec/check_spec.py \
  DeliveryGuide/build-spec/build-specs/US-001.yaml \
  DeliveryGuide/data/source
```

Journey scripts:

```bash
python3 DeliveryGuide/build-spec/check_e2e.py \
  DeliveryGuide/build-spec/e2e/JRN-01.yaml \
  DeliveryGuide/data/source
```

Checker rules include required keys, profile-relative checks, valid source IDs, one check per AC, at least one `sourceQuotes` entry per checked `acId` (or an `openQuestions` gap line), and browser `asUser` requirements. Existing specs fail until their source quotes are added. End to end scripts may use keys carried by earlier steps or listed in `setup.provides`; the checker warns on carried keys no later step uses and on unused setup provides.

## Safety boundary

`build-profile.yaml` sets `outsideWrites: none`. Specs that touch payments, tax providers, email or payment links must use sandbox/test/stub settings only and stop if a live provider is found. Specs never contain credentials, tokens, passwords, org IDs, real customer emails or private machine paths.
