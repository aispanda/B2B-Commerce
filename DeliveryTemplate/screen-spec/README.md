# Screen spec starter

This folder holds reusable templates, schemas, a worked example and a checker for screen design. It does not hold the guide's real screen specs yet. A guide keeps its screen specs and mappings under `data/source/screens`, and keeps storefront tokens in `storefront-tokens.json`.

## Files

`schema/screen.schema.json` owns the shared screen contract. It is a JSON Schema draft 2020-12 file for `schemaVersion`, `screenId`, `title`, `states`, `sections` and `gaps`. It defines the element kinds, the required values, the optional action destination and the element id pattern. A shared screen spec describes what the buyer sees and cites acceptance criteria; it must not carry platform terms.

`schema/mapping.schema.json` owns the mapping contract for one platform. It defines `schemaVersion`, `screenId`, `platform` and `entries`, with each entry carrying `elementId`, `disposition`, `component`, `setting`, `sourceIds` and `note`. A gap entry needs a note.

`templates/screen.json` owns the blank starting point for a shared screen spec. It is valid against the screen schema and has no content yet.

`templates/mapping.json` owns the blank starting point for a platform mapping. It is valid against the mapping schema and has no entries yet.

`templates/tokens.json` owns the sample token set in DTCG 2025.10 form. It has color, font, space and radius primitives plus semantic aliases for `action.primary.background`, `text.default`, `surface.card` and `focus.ring` that point at primitives with the `{}` alias syntax.

`examples/` owns one synthetic worked example: `item-detail.screen.json`, `item-detail.mapping.lwr.json`, `storefront-tokens.json` and the small stub CSV files that let the checker run without a guide. The screen is a generic item detail page and has no real business data or platform terms.

`examples/negative/` owns the intentionally broken example. `broken.screen.json`, `broken.mapping.lwr.json`, `storefront-tokens.json` and the stub CSV files produce exactly four problems, and `expected-diagnostics.txt` records the required output.

`check_screens.py` owns the deterministic checker. It uses the Python standard library only and takes `--root <guide dir>` and `--mode draft|publish`. It checks screen ids, element ids, acceptance criterion references, copy keys, optional components, token roles and aliases, state coverage, action destinations, mapping completeness and platform terms. It prints one line per problem as `file: id: property: expected fix` and exits 1 when any error remains.

## Run the checker

Run the worked example and the negative example from this folder:

```sh
python3 check_screens.py --root examples --mode publish
python3 check_screens.py --root examples/negative --mode publish
```

The first command exits 0 with empty output. The second exits 1 and its output matches `examples/negative/expected-diagnostics.txt`.

For a guide with screens, run the checker against the guide directory:

```sh
python3 check_screens.py --root ../DeliveryGuide --mode publish
```

When `data/source/screens` does not exist yet, the guide hooks skip the screen checker so existing checks stay unchanged.
