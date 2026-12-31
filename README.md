# B2B Commerce

[Open the ABC Med delivery guide](https://aispanda.github.io/B2B-Commerce/DeliveryGuide/) to see how a fictional medical device supplier plans its Salesforce B2B Commerce store. Follow a buyer from account access through ordering, fulfillment and service. Each journey connects the work people do to the requirements and evidence a delivery team would need.

## Where to start

Business analysts can start with a [journey](DeliveryGuide/data/source/journeys.csv) and compare the example with their own process. Use the [decision register](DeliveryGuide/data/source/decisions.csv) to identify questions for a workshop.

Solution architects can inspect a [capability](DeliveryGuide/data/source/capabilities.csv), check its prerequisites and limits, then follow its source IDs to the [documentation register](DeliveryGuide/data/source/docsources.csv). The [data model](DataModel/) explains the records involved.

Developers and testers can compare the [acceptance criteria](DeliveryGuide/data/source/acceptance-criteria.csv) with the available [build specifications and end to end scripts](DeliveryGuide/build-spec/). These drafts describe what to build and what evidence to collect.

## Use the guide with your own AI agents

Give your agent the [Markdown guide](DeliveryGuide/delivery-guide.md) for reading or the [JSON export](DeliveryGuide/data/delivery-guide-data.json) for looking up records by ID. The [file index](DeliveryGuide/llms.txt) links to the published versions. If your agent cannot open links, download the export and attach it to your request.

For example, use this prompt to prepare a test review.

> Read journey `JRN-08` and its steps in order. For each step, list the actor, the story ID, the acceptance criterion ID and the evidence a tester should collect. Explain how the tester can tell whether the order in history is the same order the buyer placed. Cite the rows you used. Separate documented behavior from assumptions and list any questions for the team. Leave all test results as `NOT RUN`.

Check the answer against the [journey steps](DeliveryGuide/data/source/journey-steps.csv) and the [draft script](DeliveryGuide/build-spec/e2e/JRN-08.yaml). Before adapting the example, replace the fictional decisions with your own requirements and verify what your environment supports.

Read [how the guide is built](DeliveryGuide/README.md) to maintain the data and site. Use the [delivery template](DeliveryTemplate/README.md) to apply the same method to another product. The [folder manifest](FOLDER-MANIFEST.md) lists earlier epic and story material.

## Disclaimer

ABC Med is fictional. The people and data are invented for demonstration and learning. This repository contains no approved client requirements. Treat a claim about behavior in a Salesforce environment as unverified unless a result file records the test and its evidence.

The material is provided as is, without warranty. You use it at your own risk and are responsible for reviewing, testing and securing anything you adopt. See the [security policy](SECURITY.md) for scan coverage and how to report a problem.

[![Security scan](https://github.com/aispanda/B2B-Commerce/actions/workflows/security-scan.yml/badge.svg?branch=main)](https://github.com/aispanda/B2B-Commerce/actions/workflows/security-scan.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/aispanda/B2B-Commerce/badge)](https://scorecard.dev/viewer/?uri=github.com/aispanda/B2B-Commerce)

## Licences

The documentation, data, diagrams and other guide content use [CC BY 4.0](LICENSE). When you reuse the content, credit [aispanda, B2B Commerce](https://github.com/aispanda/B2B-Commerce), link to the [licence](https://creativecommons.org/licenses/by/4.0/) and indicate any changes.

The code uses the [MIT licence](LICENSE-CODE). Keep the copyright and permission notices in copies or substantial portions of the code. Material from other publishers remains subject to their own terms.
