# Sales Data Studio

A bilingual sales-operations workspace that takes a messy CSV and returns an auditable clean dataset plus a revenue dashboard. It runs entirely in the browser and has no backend, accounts, dependencies or API keys.

![Desktop preview of volume metrics, monthly revenue, and product data](docs/studio-desktop.jpg)

## Try it

Open the [live demo](https://mohamedmigo.github.io/sales-data-studio/) and use the built-in synthetic dataset or upload a CSV/TSV (up to 10 MB). For local development:

```sh
python -m http.server 8765
```

Open `http://localhost:8765`. Use a server, not a double-clicked HTML file, so the browser can load ES modules.

## Workflow

1. Import a CSV/TSV with English or Arabic headers, or load the synthetic sample.
2. Inspect duplicates and rejected records in **Data quality**. Rows are cleaned independently; invalid rows do not contribute to revenue.
3. Explore revenue by month and category, best products, order counts, and average order value. Filter by month, region and category.
4. Download the **full** cleaned dataset and an audit of excluded records. Filters limit only the display. Choose the currency symbol appropriate to your file; the app does not convert amounts.

### Input schema

```csv
date,order_id,product,category,region,units,unit_price
2026-01-04,S-101,Desk Lamp,Home,Cairo,2,45
```

Dates must be ISO calendar dates. Units must be positive integers; unit prices must be nonnegative. Numeric values use a decimal point; thousands commas are supported in quoted CSV cells. Revenue is the sum of per-line rounded amounts. An order can contain multiple distinct lines. Exact duplicates are removed after normalization, so truly identical order lines should be combined into one quantity before import. CSV exports neutralize leading spreadsheet formulas in text cells.

This is a portfolio prototype, not accounting or ERP software: no tax, returns, currency conversion, persistent storage or server upload. Reloading discards imported data. The included demo uses synthetic records.

## Implementation and tests

- `engine.mjs`: parsing, validation, duplicate detection, aggregation, CSV export.
- `app.mjs`: interface, local-only file handling, filters, localization and accessibility state.
- `index.html` and `style.css`: responsive layout without frameworks.
- `node --test tests/engine.test.mjs`: dependency-free unit tests.
- `node tests/browser.cjs`: optional end-to-end smoke test with Playwright and Chromium installed. Start the local server above first. Use `BASE_URL` or `CHROMIUM_PATH` to override defaults.

[Mobile Arabic preview](docs/studio-mobile.jpg)
