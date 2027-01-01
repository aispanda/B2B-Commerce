# AI Native Delivery

This page describes a reusable delivery method. It uses a fictional storefront as a worked example. Open [index.html](index.html) in a browser to review it. The page and template downloads work locally. The embedded quantity demo loads the compact preview route and needs internet access.

## Rebuild

From the repository root, run:

```sh
python3 ai-native-delivery/src/build.py
```

The script uses the Python standard library. Commit the changed sources alongside the regenerated `index.html`. GitHub Pages serves the generated page directly.

| Source | Edit here |
| --- | --- |
| [content.json](src/content.json) | Copy, all 15 method steps, examples, download contents, proof links and preview settings |
| [page.html](src/page.html) | Layout, styles, interactive panels, role diagram and shared icons |
| [diagram.svg](src/diagram.svg) | Hero artwork with labels supplied by the page |
| [marks](src/marks/) | Archived marks, excluded from the public build |
| [build.py](src/build.py) | Download serialization, reference validation and the page build |

## Review before publishing

The framework and downloads use Direction, Design, Build and Governance. The build checks the register map against the guide CSV filenames when the source folder is present. It also checks that each download appears once. Downloads are simplified examples or blank forms for practice. The Sources download uses a real documentation reference. The fictional quantity values appear in the Requirements download. The register links open the full schemas and records.

Keep public copy role based. Provider artwork and benchmark assets stay out of the build. Verify the linked evidence before changing preview counts or removing a Pending label. A preview story can include a placeholder. User acceptance requires separate evidence.

Check the register disclosure, all 15 method steps, seven preview states and template downloads at desktop and phone widths. Run the repository proof gate before review.

## Shared preview

The worked example uses one state selector and two views. In `src/content.json`, `quantityDemo` selects view patterns and state keys. `previewBindings` declares the state labels, story prefixes, icon bindings and validation requirements. The build rejects missing references and unknown patterns. Check every view and state against the published preview before release. These checks validate local references only. Human review is still required for source accuracy and broader coverage.

The product image beside the Product page preview is the fictional [SKU-NIT-100 fixture image](https://github.com/aispanda/abc-b2b-storefront-preview/blob/a8266db11e318a7b902d9f8bd1262743d340c416/src/assets/products/sku-nit-100.webp). The published story still renders its own placeholder. Update the image reference in `quantityDemo.productImage` if the sample changes.
