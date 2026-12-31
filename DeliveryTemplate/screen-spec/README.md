# Screen spec starter

This folder holds the reusable CSV templates, worked examples and deterministic checker for screen design. It does not hold the guide's real screen rows. The guide keeps its screen registers under `data/source`: `components.csv`, `data-points.csv` and `screen-states.csv`.

## Files

`templates/data-points.csv` owns the header for the data point register. Each row names one value shown on a screen, its kind, its source system, source object and field, API status and source, label key, help key, states where it appears, components and acceptance criteria. Kinds are text, number, currency, date, image, link, placeholder, accessibilityLabel and message. Source systems are salesforce, erp, pim, cms, integration, computed and ui-copy.

`templates/components.csv` owns the header for the component register. Each row names one reusable part, its parent component or screen ids, the LWR component and setting, disposition, sources and notes. A screen id is a top parent. A part may sit inside several parents. Parent loops are rejected.

`templates/screen-states.csv` owns the header for screen states. Each row names a screen and state, the trigger, disabled components, message key, next action and acceptance criteria. Every key state listed in `external-screens.csv` for a screen with rows needs a state row, and each message key must match a message row in the data point register.

`templates/tokens.json` owns the sample token set in DTCG 2025.10 form. It is kept for the token and preview work.

`examples/` owns one synthetic worked example with screen SCR-901: tiny stub CSV tables plus `components.csv`, `data-points.csv` and `screen-states.csv`. It uses no real business terms.

`examples/negative/` owns a broken synthetic example whose checker output matches `expected-diagnostics.txt` exactly. It covers an unknown parent, a parent cycle, an unknown acceptance criterion, a missing copy key, a verified field without an api source, an unknown source system, a duplicate data point and a message row without shown states.

`check_screens.py` owns the checker. It uses the Python standard library only and takes `--root <guide dir>` and `--mode draft|publish`. It prints one line per problem as `file: id: property: expected fix` and exits 1 on any problem.

## Checker rules

The checker verifies unique ids, component and parent references, parent chains that reach a screen, no parent cycles, component source ids, data point source rules, copy and help keys, state ids, message rows, state coverage, acceptance criterion links and duplicate data points. A screen-state row may leave `acIds` empty to record a named gap (no acceptance criterion covers that state); keep `nextAction` to the buyer's next step only and do not put a free-text Named gap marker in it. A data point may leave acIds empty only when its notes field starts with GAP: and names the gap. A verified row needs an api source. Custom `__c` names are always proposed. Computed rows explain who computes the value in notes. Message rows are ui-copy rows with shown states.

## Run the checker

Run the worked example and the negative example from this folder:

```sh
python3 check_screens.py --root examples --mode publish
python3 check_screens.py --root examples/negative --mode publish
```

The first command exits 0 with empty output. The second exits 1 and its output matches `examples/negative/expected-diagnostics.txt`.

For a guide with rows, run the checker against the guide directory:

```sh
python3 check_screens.py --root ../DeliveryGuide --mode publish
```

Step 4 of the screen method uses the Storybook preview in aispanda/abc-b2b-storefront-preview, reading these registers at a pinned commit. No preview lives in this guide.
