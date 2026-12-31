# AI Native Delivery

This page describes a reusable delivery method. It uses the fictional ABC Med storefront as a worked example. Open [index.html](index.html) in a browser to review it. The page and template downloads work locally. The embedded quantity demo loads the compact preview route and needs internet access.

## Rebuild

From the repository root, run:

```sh
python3 ai-native-delivery/src/build.py
```

The script uses the Python standard library. Commit the changed sources alongside the regenerated `index.html`. GitHub Pages serves the generated page directly.

| Source | Edit here |
| --- | --- |
| [content.json](src/content.json) | Copy, workflow steps, examples, proof links and Storybook settings |
| [page.html](src/page.html) | Layout, styles, interactive panels, role diagram and shared icons |
| [diagram.svg](src/diagram.svg) | Hero artwork with labels supplied by the page |
| [marks](src/marks/) | Third-party product marks and their sources |
| [build.py](src/build.py) | Fictional download templates and the page build |

Product marks identify the corresponding tools. The artwork comes from [CodeRabbit](https://www.coderabbit.ai/press-kit), [Greptile](https://www.greptile.com/design), [Gitar](https://gitar.ai), [Muse](https://muse.ai/images/favicon/app-squiggle.svg), [Devicon](https://github.com/devicons/devicon), [Simple Icons](https://github.com/simple-icons/simple-icons), [Lobe Icons](https://github.com/lobehub/lobe-icons), [Google Antigravity press assets](https://antigravity.google/press/) and the [TypeSafe AI](https://typesafe.ai/) site icon.

## Benchmark preview

The chart is the original public Artificial Analysis export from 30 December 2026. It is stored in `src/assets/` and embedded by the build. Use the [live chart](https://artificialanalysis.ai/models#intelligence-per-task-tabs) to export a newer snapshot. Keep the source credit in the image, update the asset name and capture date in `content.json`, and rebuild.
