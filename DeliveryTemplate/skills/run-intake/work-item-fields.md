# Work item fields (tool neutral)

Agree the mapping once per run. Every tracker (an issue tracker, a task board or a spreadsheet) gets the same content under its own field names. Keep each item short and scannable.

| Field | Rule |
|---|---|
| id | Stable pipeline id, for example `US-012` or `CAP-004`. Never reused. |
| title | 8 words or fewer. |
| goal | One sentence: who gets what outcome. |
| acceptance | Link or ids of the acceptance criteria; never pasted Gherkin. |
| source | Decision id and source ids; never raw URLs. |
| state | One of the tracker's states, mapped once to DRAFT, READY, BUILDING, BUILT, UNIT_PASS, UNIT_FAIL, E2E_PASS, BLOCKED. |
| next | One line under 15 words. |

Suggest these to the owner; they may add or drop fields. The pipeline CSVs stay the source of truth; the tracker mirrors them.
