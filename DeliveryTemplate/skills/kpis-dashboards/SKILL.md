---
name: kpis-dashboards
description: Use for stage S8 to write kpis.csv and dashboards.csv, each KPI answering a persona business question and traced to stages, journeys and data entities.
---
# KPIs and dashboards (S8)

## Inputs
- stages, capabilities, stories, journeys, journey steps, data entities, personas (businessQuestions).

## Steps
1. Start from persona businessQuestions. Each KPI answers at least one.
2. Every stage has at least one KPI; every journey reaches a KPI through its step stages.
3. KPI row: id, name, successFactor, measures, formula, guardrail, dataSource, stageIds, dashboardId, sourceIds, baseline, target, evidenceStatus, verificationStatus. Dashboard row: id, name, audience (the personas whose questions its KPIs answer), purpose, kpiIds, reports, sourceIds.
4. Each KPI has exactly one dashboard. Each dashboard has 2 to 4 reports named `name:object`, each object a primary data entity.
5. Baseline and target `TODO`. evidenceStatus Candidate, verificationStatus NOT RUN.
6. Data the product does not store: dataSource `External event: TODO`, and say so.
7. Run `check_template.py`.
