# Engineering validation summary

| Scope | Evidence |
|---|---|
| Private local browser | 474 passed / 0 failed; 80 route/theme/viewport cases |
| Private scoped automated accessibility | 0 reported axe violations; owner manual review recorded; not WCAG certification |
| Private exports and session | 8 verified exports; protected access denied after sign-out |
| Native reports | 7 Power BI pages, 0 invalid DAX measures; owner native QGIS review |
| Recovery drill | 51 tables / 19,337 rows, logical content matched in isolated restore; not full DR certification |
| Documentation | 6 hashed deliverables verified locally |
| Public synthetic regression | 6 Node tests passed |
| Public synthetic screenshot QA | 32 route/theme/viewport cases, 11 interactive checks, 35 PNGs; no page errors or external requests observed |

Private metrics are a fixed aggregate extract from the pinned local acceptance record; raw receipts, databases, reports and coursework remain private. The new browser evidence is a local run of the public source; hosted website availability is a separate check.

- [Aggregate engineering summary](ENGINEERING_SUMMARY.json)
- [Public screenshot receipt](DEMO_CAPTURE_RECEIPT.json)
- [Engineering limitations and scope](ENGINEERING_CASE_STUDY.md)
