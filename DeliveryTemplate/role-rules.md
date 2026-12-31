# Role rules

## Canonical source

The canonical public role rules live in Agent Relay Kit, pinned for this checkout to commit `127daa42ee829105e4c1f98ce0caa0ece8a9b29f`, not in this repository:

- Source: https://github.com/aispanda/agent-relay-kit/blob/127daa42ee829105e4c1f98ce0caa0ece8a9b29f/docs/role-rules.md
- Published page: https://aispanda.github.io/agent-relay-kit/ (built from `127daa4`)
- Gate template: https://github.com/aispanda/agent-relay-kit/blob/127daa42ee829105e4c1f98ce0caa0ece8a9b29f/templates/GATES.md
- Retro notes: https://github.com/aispanda/agent-relay-kit/blob/127daa42ee829105e4c1f98ce0caa0ece8a9b29f/docs/role-rules-retro.md

Do not copy the full rules here; keep the pinned link as the single canonical reference for this repository.

## Owner words

Quoted owner words, 2026-12-30 (agent names masked to public role labels):

- `direct`: "<parallel-role> and <executor-role> are directly talking to each other. So that is permitted."
- `duet`: "you can also directly discuss with <reviewer-role> without my approval"
- `merge`: "Yes, executor can merge."
- `coordinator_merge`: "I authorize you but you if you merge it, you have to tell you have to merge and notify the we have merged."

## Project confirmations

These project confirmations follow the canonical rules and the owner words above:

- Merge authority: `brief.merge: yes` plus all required checks green allows an executor merge. When the executor merges, it must notify the coordinator that the merge happened. Force push, history rewrite, bypass, or merging with a non-green check requires quoted `owner_words` in the brief.
- Owner words: quoted `owner_words` or an accepted decisions-register row are accepted; a relay that adds a new claim still needs the recorded words.
- Direct coordination: the executor may communicate directly with the parallel role and the reviewer as permitted by the owner words above, keeping the coordinator copied and within the role limits: no merges by parallel or reviewer, no decisions, RAID logging, scope changes or final calls.
- Assumptions A1 to A4 are adopted except where they conflict with the rules above.
- Enforcement scripts for the full brief schema are implemented in `check_brief.py` and `brief-template.yaml`: concrete `run_on` values, `skills`, `merge`, `edits`, `gates`, Stop conditions, and Accepted-or-quoted owner-words decision validation.

## Related repository files

- [Executable B2B gates](role-gates.md)
- [Durable retro notes](role-rules-retro.md)
- [Operating model](operating-model.md)
- [Stage roles](agents/roles.yaml)
