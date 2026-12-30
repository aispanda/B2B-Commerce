# Role rules

## Canonical source

The canonical public role rules live in Agent Relay Kit, not in this repository:

- Source: https://github.com/aispanda/agent-relay-kit/blob/main/docs/role-rules.md
- Published page: https://aispanda.github.io/agent-relay-kit/
- Gate template: https://github.com/aispanda/agent-relay-kit/blob/main/templates/GATES.md
- Retro notes: https://github.com/aispanda/agent-relay-kit/blob/main/docs/role-rules-retro.md

Do not copy the full rules here; keep the link as the single canonical reference.

## Project confirmations

The coordinator reconciliation for this repository applies these points from the canonical rules:

- Merge authority: `brief.merge: yes` plus all required checks green allows an executor merge. Force push, history rewrite, bypass, or merging with a non-green check requires quoted `owner_words` in the brief.
- Owner words: quoted `owner_words` or an accepted decisions-register row are accepted; a relay that adds a new claim still needs the recorded words.
- Parallel coordination: keep the narrow direct scope for handoff drafts, stuck second opinions and PR diff findings, with the coordinator copied. No merges, decisions, RAID logging, scope changes or final calls.
- Assumptions A1 to A4 are adopted except where they conflict with the rules above.
- Enforcement scripts for the full brief schema are a follow-up brief; until then existing checkers keep their current required fields.

## Related repository files

- [Executable B2B gates](role-gates.md)
- [Durable retro notes](role-rules-retro.md)
- [Operating model](operating-model.md)
- [Stage roles](agents/roles.yaml)
