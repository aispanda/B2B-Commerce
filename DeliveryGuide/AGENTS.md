# DeliveryGuide agent instructions

- Edit `data/source/*.csv` only; never hand-edit the generated JSON/JS or HTML data.
- Run `python3 export_delivery_guide.py` then `python3 validate_guide.py` after any source change; fix FAIL lines before committing.
- Keep links on the child side: story→capability, AC→story, capability→source/decision, screen→capability/dataEntity/source. Reverse links (including `dataEntities[].screenIds`) and `coverage` are generated.
- Use ABC Med only as a fictional illustrative example; no real company names, links, credentials or private IDs.
- Salesforce docs are capability grounding only; cite `sourceIds`, never paste raw URLs into stories/ACs/capabilities. Exception: `data-entities.csv` may carry its DataModel-derived `sourceUrl` after the validator allowlist check.
- `external-screens.csv` inventories external LWR storefront screens only; internal Salesforce OOTB/configurable pages are out of scope. Keep screen records in that file rather than adding a surface column.
- Prefer standard Salesforce objects/features. Do not propose/recommend custom objects or fields unless unavoidable; record `[OPEN]` justification, mark `(candidate)`, and treat captured `Custom / packaged` DataModel entities as inventory only.
- Do not claim approval, implementation, org verification or acceptance; keep `evidenceStatus` Documented/Candidate and `verificationStatus` NOT RUN in the public build.
- Public build rules: no `Org-verified`, `Passed`, `Client-specific`, no `appliesTo: Client`. Keep future client overlays in a separate private location.
- Preserve existing pages and DataModel behavior; keep this guide zero-build static HTML/CSS/JS.
- After edits test both desktop and mobile widths, hash deep links, search, export menu and no console errors; commit and verify the GitHub Pages URL.
