# Sales Data Studio

A bilingual sales-operations workspace that combines monthly or multi-store spreadsheets, cleans them against a fixed sales schema, and produces a dashboard and traceable exports. Processing runs in the browser. There is no service account, backend, remote storage, analytics, or API key.

![Desktop overview with the local file import and revenue dashboard](docs/studio-desktop.jpg)

## Try it

Open the [live demo](https://mohamedmigo.github.io/sales-data-studio/) and load the synthetic sample, or drag in a batch of up to **10 CSV, TSV, or XLSX files**. Use **Download CSV input template** to see the required schema.

For local development:

```sh
python -m http.server 8765
```

Open `http://localhost:8765`. Use a server, not a double-clicked HTML file, so the browser can load ES modules and the XLSX worker.

## Workflow

1. **Import and combine.** Use a matching schema across files. Columns may be reordered and may use supported English or Arabic aliases. The first nonempty row is assumed to be the header. XLSX import reads only the first worksheet and accepts native Excel date cells. Invalid or unreadable files are reported separately; they do not discard other valid files in the batch.
2. **Review data quality.** Check retained/rejected counts per source, plus the specific record and reason for each exclusion. Input record numbers include the header and skipped blank records when present; wrapped quoted text is part of one CSV record. A duplicate is a whole normalized sales line, not merely the same order ID. The first occurrence is retained across the batch.
3. **Explore revenue.** Filter the dashboard and records by month, region and category; compare the time trend and top products. Currency is a display label only.
4. **Export.** Download the complete clean sales CSV with `source_file` and `source_record`, or the complete CSV audit with source files, source record numbers and row/file diagnostics. Filters change the view, not the export. The interface previews up to 100 audit entries.

![Batch audit with file summaries and real row-level diagnostics for synthetic fixtures](docs/studio-batch-audit.jpg)

### Input schema

```csv
date,order_id,product,category,region,units,unit_price
2026-01-04,S-101,Desk Lamp,Home,Cairo,2,45
```

Use ISO dates (`YYYY-MM-DD`) in text files. Unit counts must be positive integers, and prices must be nonnegative. Numeric cells accept a decimal point and grouped thousands; text amounts may use equivalent Arabic separators and digits. Revenue sums amounts rounded per line. A sale line above 10 million in the chosen currency is rejected; files with over 100,000 parsed data rows are skipped. Distinct lines can share one order ID; identical legitimate lines need consolidating into one quantity before import. Give different orders unique IDs across the batch. CSV exports neutralize leading spreadsheet formulas in text cells.

### Limits and privacy

- 10 files per batch, 10 MB per file, 20 MB total. Only the first XLSX worksheet is read. Legacy XLS, XLSM, password-protected workbooks, and ZIP64 workbooks are not supported. Excel formulas are not executed.
- Each XLSX read runs in a dedicated local worker, with boundaries on the workbook archive and expanded size, 100,000 data rows and 220 columns, and a 12-second deadline. Imported data lives in memory and is lost on reload.
- The parser and its license notices are committed under `vendor/`, with a pinned rebuild recipe. No external scripts are loaded. This is **not** accounting or ERP software: no currency conversion, tax calculations, returns, shared accounts, or permanent storage.

## Implementation and tests

- `engine.mjs`: CSV/TSV parsing, validated batch consolidation, duplicate tracing and exports.
- `app.mjs`, `index.html`, and `style.css`: accessible, responsive application and Arabic/English UI.
- `xlsx-worker.mjs`: bounded local XLSX reader; `vendor/NOTICE.md` describes the pinned dependency and licensing.
- `node --test tests/engine.test.mjs`: dependency-free engine tests.
- `node tests/browser.cjs`: optional smoke suite with Playwright and Chromium installed. Start the local server first, and set `BASE_URL` or `CHROMIUM_PATH` if needed. It covers a mixed CSV/XLSX batch, deduplication, source audit, skipping malformed files, exports, no third-party requests and mobile RTL.

[Mobile Arabic preview](docs/studio-mobile.jpg)
