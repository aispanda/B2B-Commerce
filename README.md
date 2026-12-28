# B2B Commerce portfolio

[![security-scan](https://github.com/aispanda/B2B-Commerce/actions/workflows/security-scan.yml/badge.svg?branch=main)](https://github.com/aispanda/B2B-Commerce/actions/workflows/security-scan.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/aispanda/B2B-Commerce/badge)](https://scorecard.dev/viewer/?uri=github.com/aispanda/B2B-Commerce)

## Disclaimer
This repository is a fictional demo and learning resource. Company names, people and data are invented; it is not a real client project and not approved requirements. Nothing here has been run against a live Salesforce org unless a result file says so.

Provided as is, without warranty of any kind. You use it at your own risk and are responsible for reviewing, testing and securing anything you adopt. See LICENSE (content, CC BY 4.0) and LICENSE-CODE (code, MIT).

Security: every push is scanned for secrets and known vulnerabilities (see the badges above and SECURITY.md). To report a problem, follow SECURITY.md.

Migration pending. Placeholder pages identify intended scope; they do not establish completed implementation or acceptance.

Use [the Excel navigation register](B2B-Commerce-Delivery-Register.xlsx) and [folder manifest](FOLDER-MANIFEST.md) to find an epic or story. Owners, dates and live delivery status remain in ClickUp. Private task links, source mappings and private implementation links are excluded.

See [the documentation batch brief](BATCH.md) for writer scope, source-access gates and the explicit guide override. The batch brief also pins the operational guide for all drafts in the batch.

## Source authority

ClickUp writeback is outside this documentation-only batch. Sync: **Pending — deferred by instruction**. Resulting GitHub stories are **migration drafts**. Until a separately authorized and verified authority transition, original sources retain requirements authority.

Original source review remains pending. Accepted requirements and acceptance criteria from original sources take precedence over stale summaries. Each migrated story must identify the reviewed authority for requirements, implementation code and delivery evidence separately. A navigation link does not establish any of these.

The shipment integration repository remains authoritative for its implementation. Repeated links to its shared parent guide do not mean the ten individual shipment stories have been migrated. Private CMS implementation details remain excluded until a sanitized public reference is approved.

## Epics

- [E01 Customer ordering](epics/e01-customer-ordering/README.md)
- [E02 Consignment ordering](epics/e02-consignment/README.md)
- [E03 Order submission](epics/e03-order-submission/README.md)
- [E04 Post-order experience](epics/e04-post-order/README.md)
- [E05 Procurement workaround](epics/e05-procurement/README.md)
- [E06 Buyer access and administration](epics/e06-buyer-access/README.md)
- [E07 Collaborative and repeat purchasing](epics/e07-repeat-purchasing/README.md)
- [E08 Order Management servicing readiness](epics/e08-order-servicing/README.md)
- [E09 Returns, exchanges and settlement](epics/e09-returns-settlement/README.md)
- [E10 Shipment tracking integration](epics/e10-shipment-tracking/README.md)
- [E10-A Trustworthy Salesforce shipment foundation](epics/e10-a-shipment-foundation/README.md) (under E10)
- [E10-B Reliable twice-daily dispatch ingestion](epics/e10-b-dispatch-ingestion/README.md) (under E10)
- [E10-C Carrier progress and buyer visibility](epics/e10-c-carrier-visibility/README.md) (under E10)
- [E11 Headless storefront experience](epics/e11-headless-storefront/README.md)
- [E13 Delivery tooling and method](epics/e13-delivery-method/README.md)
- [E14 CMS content integration](epics/e14-cms-integration/README.md)

E12 Autonomous storefront delivery kit and W05 remain deferred. No folder or implementation work is included.

## Interactive data model

[Open the Commerce object model guide](https://aispanda.github.io/B2B-Commerce/DataModel/) — journey stories, object definitions and interactive relationship diagrams.

The editable page, structured source data and regeneration utilities are in [Data Model](DataModel/). See its [maintenance guide](DataModel/README.md) for a tool-independent handoff. The existing portfolio documents above retain their stated status and authority.

## Delivery guide

[Open the B2B Commerce Delivery Guide](https://aispanda.github.io/B2B-Commerce/DeliveryGuide/) — the working v1 thin slice: stages, capabilities, stories with Gherkin acceptance criteria, coverage and sources. ABC Med is a fictional illustrative example with synthetic data.

The editable source CSVs, generator, validator and maintenance guide are in [DeliveryGuide](DeliveryGuide/). See its [README](DeliveryGuide/README.md) and [AGENTS.md](DeliveryGuide/AGENTS.md).

## Licensing

This repository uses two licenses:

- **Content** — documentation, CSV data, generated JSON, diagrams, and other guide material — is licensed under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/legalcode). See [LICENSE](LICENSE).
- **Code** — Python, JavaScript, HTML, and CSS — is licensed under the [MIT License](LICENSE-CODE).

### Attribution

When you reuse or adapt the content, you must:

- credit **aispanda — B2B-Commerce**, with a link to https://github.com/aispanda/B2B-Commerce;
- link to the CC BY 4.0 license; and
- indicate if you made changes.

Suggested attribution: *Based on aispanda, B2B-Commerce (https://github.com/aispanda/B2B-Commerce), licensed under CC BY 4.0.*

For code, keep the copyright notice and the MIT permission notice in all copies or substantial portions (see [LICENSE-CODE](LICENSE-CODE)).

Third-party material cited or linked (for example Salesforce documentation, Trailhead, or standards references) remains under its own terms.
