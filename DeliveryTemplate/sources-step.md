# S1 sources (official-docs-only)

Use when `run.yaml` `sourceMode` is `official-docs-only`. Inputs: `run.yaml`, `templates/sources.csv`. Outputs under the product `DeliveryGuide/data/source/`: `sources.csv`, `decisions.csv`. S1 records sources and decisions only. Capabilities are built in S2 from these sources.

## Steps

1. Read `run.yaml`: product, release, sandbox licenses and features, allowed domains.
2. Split the product into product areas from the journey spine and scope.
3. Search only the domains in `run.yaml` `allowedSourceDomains`. In official-docs-only mode research official vendor product docs and Trailhead pages only.
4. For each product area, open an official page and record one `sources.csv` row: `id`, `title`, `url`, `versionOrState`, `lastChecked`, `supports`, `limits`, `category`, `useFor`, `topics`, `authorityTier`, `status`. `authorityTier` is `primary-official` for official vendor product docs or Trailhead on an allowed domain (for example help.salesforce.com or help.tableau.com) and `official-github` for an official vendor GitHub repository. `status` is `active` for pages used by capabilities. `limits` states documentation only, not org proof.
5. If a page does not state an API name, id, field, flow or URL, write `TODO` and an open question. Never invent one.
6. Record scope decisions in `decisions.csv` with id, statement, owner, date, status and authority.
7. Stop and ask the owner if a product area has no official page. Do not substitute blogs, partner posts, unofficial sources or guesses, and do not create a capability for that area until an official page exists.

## Gate

`check_template.py` PASS. Every source has the required fields, an allowed domain URL and a last checked date. Owner approves source scope. Duet review passes before S2.
