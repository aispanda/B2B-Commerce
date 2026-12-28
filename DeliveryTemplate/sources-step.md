# S1 sources (official-docs-only)

Use when `run.yaml` `sourceMode` is `official-docs-only`. Inputs: `run.yaml`, `templates/sources.csv`, `templates/capabilities.csv`. Outputs under the product `DeliveryGuide/data/source/`: `sources.csv`, `decisions.csv`, then capabilities built only from these pages.

## Steps

1. Read `run.yaml`: product, release, sandbox licenses and features, allowed domains.
2. Split the product into product areas from the journey spine and scope.
3. Search only allowed domains: `help.salesforce.com`, `developer.salesforce.com`, `trailhead.salesforce.com`, `architect.salesforce.com`, `salesforce.com`. In official-docs-only mode research official Salesforce docs and Trailhead pages only.
4. For each product area, open an official page and record one `sources.csv` row: `id`, `title`, `url`, `versionOrState`, `lastChecked`, `supports`, `limits`, `category`, `useFor`, `topics`, `authorityTier`, `status`. `authorityTier` is `primary-official` for Salesforce docs or Trailhead and `official-github` for official Salesforce GitHub. `status` is `active` for pages used by capabilities. `limits` states documentation only, not org proof.
5. Build `capabilities.csv` only from rows recorded in `sources.csv`. Every capability row has at least one `sourceIds` value that resolves to an active source. `whatItDoes`, `prerequisites` and `limits` restate the page; do not add behavior the page does not support.
6. If a page does not state an API name, id, field, flow or URL, write `TODO` and an open question. Never invent one.
7. Record scope decisions in `decisions.csv` with id, statement, owner, date, status and authority.
8. Stop and ask the owner if a product area has no official page. Do not substitute blogs, partner posts, unofficial sources or guesses, and do not create a capability for that area until an official page exists.

## Gate

`check_template.py` PASS. Every source has the required fields, an allowed domain URL and a last checked date. Every capability has at least one active `sourceIds` value. Owner approves source scope. Duet review passes before S2.
