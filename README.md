![INDUSTRIA IQ - Industrial Intelligence and Geospatial Decision Platform, synthetic public demo](INDUSTRIA_IQ_README_COVER.png)

# INDUSTRIA IQ — synthetic demonstration

A separate, dependency-free static demonstration of industrial intelligence concepts. Every record, association and abstract site is generated specifically for the demonstration. This repository is **not** the original restricted application, its private datasets, native Power BI and QGIS files, or a certified production release.

## Run locally (Windows, no Docker)

1. Extract to a new directory outside the restricted platform, e.g. `D:\industria-iq-public-demo`.
2. Enter the extracted `industria-iq-demo` directory in PowerShell.
3. Run `node --test` with Node 22+ (no dependencies installed).
4. Start `python -m http.server 8080 --bind 127.0.0.1`.
5. Open http://127.0.0.1:8080 and use the eight routes. Ctrl+C stops the server.

## Method
- 120 generated manufacturing observations and 90 independent operational records. Means and totals intentionally remain at their own source grain.
- Sample standard deviation and Pearson correlation on the generated production data.
- 12 generated nodes, 19 undirected associations; degree and normalized harmonic centrality are computed from the graph.
- Four imaginary sites in diagram units; three normalized benefit criteria and one fabricated exclusion rule. Weighted average scores use user-editable weights. Fixed sensitivity scenarios compare leaders. These are not real geographic coordinates, surveyed criteria or site decisions.
- JSON reports explicitly identify synthetic data; no APIs, sign-in, database, analytics tracking, packages, or third-party network calls are needed.

## Publication readiness
Published standalone synthetic portfolio demonstration. Website deployment and live-host verification are separate release steps. No additional software license is granted by this update. Do not add real data, private source code, native reports, screenshots, logs, credentials or coursework-derived outputs. The .gitignore is defense in depth, not an assurance against disclosure.

The original project remains restricted, and this separate demo does not certify its unfinished full-scope requirements.

## Engineering evidence and portfolio

[Full UI screenshot gallery](evidence/README.md) · [Engineering case study](evidence/ENGINEERING_CASE_STUDY.md) · [Architecture](evidence/ARCHITECTURE.md) · [Validation summary](evidence/VALIDATION_SUMMARY.md)

![Synthetic executive overview](evidence/screenshots/desktop-dark-executive.png)

All screenshots depict generated data only. Private engineering metrics are aggregate counts; original data remains restricted.
