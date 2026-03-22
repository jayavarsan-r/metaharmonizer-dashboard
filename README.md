# MetaHarmonizer Dashboard

**GSoC 2026 — cBioPortal for Cancer Genomics**  
Curator dashboard prototype for automated clinical metadata harmonization.

🔗 **Live Demo:** [https://v0-meta-harmonizer-dashboard.vercel.app](https://v0-meta-harmonizer-dashboard.vercel.app)

---

## What This Is

cBioPortal hosts hundreds of cancer genomics studies where clinical metadata is collected from different institutions. The same concept often appears under dozens of different column names:

```
AGE, AGE_AT_DIAGNOSIS, DIAGNOSIS_AGE        →  age_at_diagnosis
RAD, XRT, Radiation                          →  radiation_therapy
STAGE, AJCC_STAGE, TUMOR_STAGE               →  tumor_stage
```

The [MetaHarmonizer](https://github.com/cBioPortal/metaharmonizer) pipeline automatically maps these columns to a standard schema using dictionary matching, ontology lookup (NCIT/UMLS), and sentence-transformer semantic embeddings. However, curators still need a UI to review, edit, and approve mappings before data is loaded into cBioPortal.

**This repository is that UI.**

It is a working prototype built as pre-proposal work for the GSoC 2026 project:  
*Automated Clinical Metadata Harmonization Dashboard for cBioPortal.*

---

## Features

### Upload & Run
- Upload CSV / TSV metadata files
- Select harmonization mode — Auto (fast) or Manual (guided)
- Trigger harmonization run with progress feedback

### Mapping Review Table
- 8-column table: original column, suggested field, confidence score, stage, method, status, edit, approve
- Confidence badges — color-coded Red / Yellow / Green (0–60 / 60–80 / 80–100%)
- Stage indicators — Stage 1 (exact match) through Stage 4 (LLM fallback)
- Filters: confidence range slider, stage selector, unmatched-only toggle
- One-click approve / reject per row

### Edit Modal
- Schema field search with autocomplete
- Dropdown suggestions with per-suggestion confidence scores
- Ontology hint text (NCIT / UMLS terms)
- Manual field override for custom mappings

### Quality Dashboard
- Confidence score distribution histogram
- Stage breakdown chart (Stage 1–4 + unmatched)
- Summary cards: total fields, match rate, average confidence
- Unmatched fields list

### Export
- Download harmonized CSV
- Download full mapping report (original → suggested, confidence, stage, method)
- Mock cBioPortal loader dispatch

### Run History
- Full list of previous runs with metadata
- Per-run statistics and stage breakdown
- Run deletion

---

## Pipeline Stages (simulated in this MVP)

| Stage | Method | Description |
|-------|--------|-------------|
| Stage 1 | Exact / Fuzzy / Alias | Dictionary-based string matching |
| Stage 2 | Ontology | NCIT / UMLS lookup |
| Stage 3 | Semantic | Sentence-transformer (SBERT) similarity |
| Stage 4 | LLM Fallback | Low-confidence fields sent to language model |

Each mapping row stores: `original_column`, `suggested_field`, `confidence`, `stage`, `method`, `approved`.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui |
| Charts | Recharts |
| Icons | Lucide React |
| Backend | Mock API (no real backend required) |
| Storage | Client-side state (SQLite planned for full implementation) |

---

## Project Structure

```
├── app/
│   ├── page.tsx              # Home / landing
│   ├── upload/page.tsx       # Upload & run trigger
│   ├── review/page.tsx       # Mapping review table
│   ├── dashboard/page.tsx    # Quality metrics dashboard
│   ├── export/page.tsx       # Export options
│   └── history/page.tsx      # Run history
│
├── components/
│   ├── app-layout.tsx        # Sidebar navigation
│   ├── mapping-table.tsx     # Main review table with filters
│   ├── edit-mapping-modal.tsx # Edit modal with suggestions
│   └── quality-dashboard.tsx # Charts and metrics
│
└── lib/
    ├── types.ts              # TypeScript interfaces
    ├── mock-data.ts          # Mock API responses
    └── utils.ts              # Utility functions
```

---

## Running Locally

```bash
# Clone
git clone https://github.com/jayavarsan-r/metaharmonizer-dashboard.git
cd metaharmonizer-dashboard

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Mock API Endpoints

All endpoints return realistic mock data. No real backend is required to run this prototype.

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/upload` | POST | Accept file, return run metadata |
| `/api/harmonize` | POST | Process file, return mappings |
| `/api/results/:runId` | GET | Get all mappings for a run |
| `/api/mappings/:id/edit` | POST | Update a mapping |
| `/api/mappings/:id/approve` | POST | Toggle approval status |
| `/api/stats/:runId` | GET | Get run statistics |
| `/api/export/:runId` | POST | Export CSV or mapping report |
| `/api/cbioportal/:runId` | POST | Mock send to cBioPortal loader |
| `/api/history` | GET | List all previous runs |
| `/api/history/:runId` | DELETE | Delete a run |

---

## Architecture

This MVP demonstrates the intended architecture for the full GSoC implementation:

```
React Dashboard (Next.js)
        │
        │  REST / SSE
        ▼
FastAPI Backend               ← To be built during GSoC
        │
        │  Python import (read-only)
        ▼
SchemaMapEngine               ← Existing MetaHarmonizer engine (untouched)
        │
   Stage 1 → Stage 2 → Stage 3 → Stage 4
        │
        ▼
SQLite via SQLModel ORM       ← Run + Mapping persistence
        │
        ▼
Export → cBioPortal Loader
```

The core MetaHarmonizer engine is **never modified** — the dashboard wraps it through a FastAPI service layer only.

---

## Evaluation Results That Motivated This Build

Before building this MVP, the MetaHarmonizer pipeline was run on the sample metadata in `data/schema/metadata_samples/new_meta.csv`:

| Metric | Result |
|--------|--------|
| Total columns | 141 |
| Stage 3 matches | 124 (87.9%) |
| Stage 2 matches | 7 (5.0%) |
| Stage 1 matches | 4 (2.8%) |
| Invalid / unresolved | 6 (4.3%) |
| Average confidence | 0.36 / 1.0 |
| Execution time | ~4 minutes |

With 87.9% of fields requiring semantic matching and an average confidence of 0.36, manual review is unavoidable for reliable harmonization. This dashboard is the tool that makes that review practical at scale.

---

## What Comes Next (Full GSoC Implementation)

- [ ] FastAPI backend replacing mock API
- [ ] Live SchemaMapEngine integration via `asyncio.run_in_executor`
- [ ] SQLite persistence (Run + Mapping tables via SQLModel)
- [ ] Server-Sent Events for real-time pipeline progress
- [ ] PostgreSQL support for multi-user deployments
- [ ] Token-based authentication and role-based permissions
- [ ] Active learning feedback loop from curator overrides
- [ ] Docker Compose for one-command local setup
- [ ] Integration with `meta_import.py` cBioPortal loader

---

## Author

**Jayavarsan R**  
B.Tech Computer Science — Vels University (3rd Year, graduating May 2027)  
GSoC 2026 Applicant — cBioPortal for Cancer Genomics  

GitHub: [jayavarsan-r](https://github.com/jayavarsan-r)  
LinkedIn: [jayavarsan](https://www.linkedin.com/in/jayavarsan)
