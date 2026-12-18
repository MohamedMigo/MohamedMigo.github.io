# Vision QA Studio

[Live demo](https://mohamedmigo.github.io/vision-qa-studio/) · AI-assisted portfolio demo; not client work.

A browser-local, reference-based quality-inspection demo for benign cosmetic changes on manufactured parts. It compares a registered reference and inspection image, highlights distinct changed areas, and makes the sensitivity trade-off measurable on a labeled synthetic suite.

![Inspection bench with reference, annotated inspection image, and validation metrics](docs/vision-qa-desktop.jpg)

## Run locally

```sh
python -m http.server 8765
```

Open `http://localhost:8765`. No backend, external packages, API keys, accounts, or network upload are required. The six runtime files can be hosted together on a static server: `index.html`, `style.css`, `app.mjs`, `engine.mjs`, `synthetic.mjs`, and `image-header.mjs`.

## Try the workspace

1. Choose a synthetic inspection case, or import a reference and inspection photo of the same aligned part.
2. Switch between annotated overlay, difference map, and original inspection. Synthetic cases also offer a dashed expected-region view.
3. Set pixel-difference threshold, minimum connected-region area, and global lighting compensation. The metric table recalculates for each setting. Choose an example by selecting its name in the table.
4. Export the current overlay PNG or the full labeled-suite CSV. Uploaded photos are unlabeled and never scored by the synthetic evaluator.

## Method and verified example

The engine optionally estimates each channel's global offset by a median of sampled paired pixels. It thresholds a weighted absolute RGB difference, groups 8-connected pixels, and filters small components. Synthetic ground-truth and predicted boxes are paired greedily one-to-one at IoU ≥ 0.25; unmatched predictions are false alarms, and unmatched expected boxes are misses.

Eight deterministic test cases include six labeled defect regions and three cases without a defect (one has local glare). With minimum area 18 px and lighting compensation enabled:

| Threshold | Matched | Missed | False alarms | Clean cases cleared |
| --- | ---: | ---: | ---: | ---: |
| 31 | 6 | 0 | 1 | 2 of 3 |
| 65 | 5 | 1 | 0 | 3 of 3 |

These numbers are calculated live from the fixture images, not a real-world accuracy claim. At the higher threshold, the small smudge is missed while the glare false alarm disappears.

## Limits

- It is classical image processing, not a trained model, and does not grade material strength or safety.
- Imported photos must be registered with matching original dimensions, viewpoint, framing and scale. There is no automatic alignment, lens correction, spatial illumination model, defect classification, production camera integration, or real quality-control certification. Glare, shadows, dust and camera movement can mimic defects.
- JPEG/PNG/WebP only, 8 MB per file, up to 32 megapixels with maximum 16,384 pixels per edge. Larger accepted images are downscaled to at most 900 pixels along their longest edge. Area units refer to analysis pixels.
- No uploaded images are saved or transmitted by the app. Reloading discards them. Do not use this demo as an industrial accept/reject decision system.

## Tests

`node --test tests/engine.test.mjs` checks components, filtering, matching, normalization, image headers, and measured threshold trade-offs.

Optional browser smoke test: start the local web server, install Playwright with Chromium, then run `node tests/browser.cjs`. Set `CHROMIUM_PATH` if the Chromium binary is not at the default path and `BASE_URL` to change the server address. Tests cover matching PNG import, mismatch, corrupt and oversized files, overlay and CSV downloads, live threshold response, mobile dimensions, and no external requests.

[Mobile preview](docs/vision-qa-mobile.jpg)
