# Architecture and data boundaries

## Private implementation (conceptual; source and data not published)
```mermaid
flowchart LR
  A[Restricted sources] --> B[Validation and lineage]
  B --> C[(PostgreSQL / PostGIS)]
  C --> D[FastAPI modular backend]
  D --> E[Next.js / TypeScript application]
  C --> F[Reviewed native analytical deliverables]
  F --> G[Power BI and QGIS]
```
## Separate public demo
```mermaid
flowchart LR
  H[Generated fictional records] --> I[JavaScript analytics]
  I --> J[Eight static HTML/CSS views]
  I --> K[Synthetic JSON exports]
```
The public demo has no database connection, authentication service or private dataset. Its architecture and screenshots must not be represented as the private platform itself.
