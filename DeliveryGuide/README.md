# ABC Med delivery guide

The [interactive guide](https://aispanda.github.io/B2B-Commerce/DeliveryGuide/) describes how people buy, sell and service orders at ABC Med, a fictional medical device supplier. Its stories are drafts. All acceptance criteria are `NOT RUN`.

## Follow an order through the guide

1. Find `JRN-08` in [journeys.csv](data/source/journeys.csv). A buyer manager needs to buy for a managed account. The [persona register](data/source/personas.csv) describes the people involved across the guide, including account reps and sales managers.
2. Filter [the journey steps](data/source/journey-steps.csv) by `JRN-08` and read in `stepNo` order. The first step produces an order for the managed account. The second checks that order in the account history.
3. Open `US-012` and `US-031` in [stories.csv](data/source/stories.csv) for the business goals. Look up `US-012-AC-01` and `US-031-AC-05` in [the acceptance criteria](data/source/acceptance-criteria.csv) for the starting conditions, action, expected result and evidence.
4. Compare the [journey script](build-spec/e2e/JRN-08.yaml) with the two steps. The first step passes `orderForManagedAccount` to the second. A tester needs the same order reference in both observations.

A [stage](data/source/stages.csv) groups related work such as buyer access or order capture. A journey can cross several stages. For AI journeys, also read the trigger, prediction source, threshold owner, human check, fallback and feedback measure. A recorded gap identifies a question the team still needs to answer.

## Check the basis for a requirement

Follow a story's `requirementSource` to [decisions.csv](data/source/decisions.csv) to see the business decision and its status. Follow its `capabilityIds` to [capabilities.csv](data/source/capabilities.csv) for the proposed approach, prerequisites and limits. [Enablers](data/source/enablers.csv) describe the configuration, integrations and other technical work behind those capabilities.

Use `sourceIds` to find the original pages in the [sources and documentation register](data/source/docsources.csv). Read the relevant passage and compare it with the expected behavior. A source can document an available feature while the team still needs to decide how to use it. The `verificationStatus` field records whether the behavior has been tested.

[External screens](data/source/external-screens.csv) cover the storefront only. A stage with no mapped screen can still involve internal work. [Data entities](data/source/data-entities.csv) describe the records involved. [Performance indicators](data/source/kpis.csv) define measures and link them to [dashboards](data/source/dashboards.csv). The [Order Management map](data/source/om-template-map.csv) records how the team treated each flow template.

## How the site is built

Edit the guide records in [data/source](data/source/) using the [schema](data/SCHEMA.md). Store each relationship on the child row. For example, an acceptance criterion holds its story ID. The exporter builds the reverse links and coverage summaries.

Stories carry a lifecycle status (`DRAFT`, `READY TO DESIGN`, `READY TO BUILD`, `BLOCKED`, `BUILT`, `TESTED`) and a short `statusReason`. An acceptance criterion reads As a / Given / When / Then and has its own persona. The acceptance criterion column formerly called `evidence` is `expectedResult`.

Page labels come from [the page copy file](data/source/ui-copy.csv) and design values come from [tokens.json](design/tokens.json). The [exporter](export_delivery_guide.py) generates the [site data](data/delivery-guide-data.json), its script version, the token stylesheet, the [Markdown guide](delivery-guide.md) and the [agent index](llms.txt). Edit the inputs so the next export preserves your changes.

## Regenerate and check the guide

From the repository root, run these commands to rebuild the outputs, check the records and start a local preview.

```sh
cd DeliveryGuide
python3 export_delivery_guide.py
python3 validate_guide.py
python3 -m http.server 8774
```

Open [the preview](http://localhost:8774/). The [validator](validate_guide.py) checks IDs, references, coverage, wording rules and agreement with generated data. During capability drafting only, `python3 validate_guide.py --gaps warn` allows missing stories to appear as warnings. Use the strict command above for story reviews and publication.

The [build guide](build-spec/README.md) explains how to check available story specifications and journey scripts. Check coverage by ID before planning a run. A successful file check or dry run leaves the acceptance criteria unverified.

For page changes, run the following checks from the repository root after the data and specification checks.

```sh
cd tools/page-gate
npm ci
npm run setup
node check_pages.mjs ../../DeliveryGuide
```

A successful page check exits with code 0. Inspect screenshots in `tools/page-gate/failures/` if it fails.

## Reuse

Guide content uses [CC BY 4.0](../LICENSE). Code uses the [MIT licence](../LICENSE-CODE). See the [project disclaimer and attribution instructions](../README.md).
