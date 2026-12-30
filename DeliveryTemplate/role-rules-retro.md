# Role rules retro

Durable lessons from the role-rule drafts and dry runs. Keep them here unless a lesson becomes a rule with a check or script.

## Lessons kept

- A shallow clone produced 18 false status-cycle errors. Use a full clone before history-based checks and never run write-mode status scripts in a shallow clone.
- Both repositories moved during tasks. Record start and end SHAs and reread the diff when a SHA moves.
- `OQ-` clashed with existing question IDs; use a distinct prefix when introducing a new ID family.
- A register draft had 8 malformed CSV rows. Run strict CSV parsing and column-count checks before review.
- Generator output depended on CSV column order and hard-coded rules and labels. Read columns by name, generate from source and prove determinism.
- A permission prompt paused wakes. Keep Drive polling as the fallback and record the exception.
- One-line briefs conflicted with active holds. Holds take effect immediately and a complete brief names active holds.
- Duplicate checklist names appeared across roles. Use one task checklist per active work package with fixed fields.
- Privacy terms must not leak in plain or split text. Use hashed scans with seeded fixtures.
- A missing-price state cited an entitlement AC. Check that a cited AC actually covers the behavior.

## What works and stays

- Drive files carry detail; wakes only alert the receiver and carry a link, subject and urgency.
- Deduplicate files and wakes by fileId.
- Parallel drafts cite repository-relative paths and row IDs.
- Scratch copies verify tests and drafts without changing repositories.
- Reviews rank findings by severity and give exact fixes.
- Owner questions are listed, consolidated and sourced; agents do not decide them.
