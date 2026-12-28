---
name: personas
description: Use for stage S4 to write personas.csv with roles, goals, challenges and the business questions that later drive KPIs.
---
# Personas (S4)

## Inputs
- stages.csv, external-screens.csv, decisions.csv, templates/personas.csv.

## Steps
1. One row per role that does work in the process. Merge roles that do the same work; keep partner or customer types as account types, not personas, unless they use a screen.
2. Fill id `PER-...`, name, role (what they do in the process), goals, challenges, businessQuestions (1 to 5, each a question a report could answer).
3. Every persona named by a stage or screen resolves to a row.
4. Run `check_template.py`.

## Never
- Use a real person or company name, or guess at sensitive traits.
