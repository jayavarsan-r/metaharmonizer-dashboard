# MetaHarmonizer - Biomedical Data Harmonization Dashboard

A professional-grade data curation and harmonization dashboard for mapping biomedical datasets to standard medical ontologies. Built with Next.js, React, and modern TypeScript.

## Overview

MetaHarmonizer is a curator-focused workflow tool designed to streamline the process of harmonizing biomedical data. It provides an intuitive interface for reviewing, approving, and exporting standardized data mappings with quality metrics and confidence scoring.

### Key Use Cases

- **Clinical Data Mapping**: Map hospital data to cBioPortal-compatible schemas
- **Research Data Curation**: Harmonize multi-study datasets to common ontologies
- **Quality Assurance**: Review mapping confidence scores and staged curation workflows
- **Data Integration**: Export harmonized data for downstream analysis platforms

## Features

### 🎯 Core Workflow

1. **Upload & Harmonization**
   - Upload CSV/TSV files with biomedical data
   - Choose between auto (fast) and manual (guided) harmonization modes
   - Automatic column mapping to standard medical ontologies

2. **Mapping Review & Curation**
   - Interactive table with 8 columns of detailed mapping information
   - Advanced filtering (confidence range, stage, unmatched-only)
   - Inline editing with dropdown suggestions
   - One-click approval workflow

3. **Edit Modal with Guidance**
   - Schema field search with autocomplete
   - Dropdown suggestions with confidence scores
   - Ontology hint text (NCIT/UMLS terms)
   - Manual field override for custom mappings
   - Custom rule creation for future harmonizations

4. **Quality Analytics**
   - Confidence score distribution histogram
   - Stage breakdown visualization
   - Unmatched fields analysis
   - Run metadata tracking

5. **Export & Integration**
   - Download harmonized CSV
   - Export mapping report with full details
   - Mock cBioPortal loader integration

6. **Run History**
   - Complete run tracking with metadata
   - Previous run review and comparison
   - Run deletion capability

## Technology Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library with latest features
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **shadcn/ui** - High-quality component library
- **Recharts** - Data visualization
- **Sonner** - Toast notifications
- **Lucide React** - Icon library

### Architecture
- **Mock API** - All endpoints return realistic mock data (no real backend required)
- **React Context** - State management
- **Client-side Storage** - Mock data persistence
- **Responsive Design** - Desktop-optimized (mobile-friendly)

## Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── layout.tsx                 # Root layout with toaster
│   ├── globals.css                # Clinical blue/gray theme
│   ├── page.tsx                   # Home/dashboard landing
│   ├── upload/
│   │   └── page.tsx               # Upload & harmonization page
│   ├── review/
│   │   └── page.tsx               # Mapping review page
│   ├── dashboard/
│   │   └── page.tsx               # Quality metrics dashboard
│   ├── export/
│   │   └── page.tsx               # Export options page
│   └── history/
│       └── page.tsx               # Run history page
│
├── components/
│   ├── app-layout.tsx             # Sidebar navigation layout
│   ├── mapping-table.tsx          # Main review table (8 columns, filters)
│   ├── edit-mapping-modal.tsx     # Mapping editor with suggestions
│   ├── quality-dashboard.tsx      # Analytics charts & metrics
│   └── ui/                        # shadcn/ui components
│
├── lib/
│   ├── types.ts                   # TypeScript type definitions
│   ├── mock-data.ts               # Mock API data & current run
│   └── utils.ts                   # Utility functions
│
├── public/                        # Static assets
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── tailwind.config.ts             # Tailwind configuration
└── README.md                      # This file
```

## Getting Started

### Prerequisites
- Node.js 18+ (LTS recommended)
- pnpm (package manager)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd gsoc

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:3000`

## Data Models

### Mapping Object
Represents a single column mapping from original to harmonized field:

```typescript
interface Mapping {
  id: string                           // Unique mapping ID
  originalColumn: string               // Source column name
  suggestedField: string               // Standard field name
  confidenceScore: number              // 0.0-1.0 confidence
  stage: 'stage1' | 'stage2' | 'stage3' | 'stage4'  // Curation stage
  method: 'exact' | 'fuzzy' | 'ontology' | 'semantic' | 'llm'
  isApproved: boolean                  // Curator approval status
  suggestions: Array<{ field: string, score: number }>
  ontologyHints: string                // Related ontology terms
}
```

### HarmonizationRun Object
Represents a complete harmonization session:

```typescript
interface HarmonizationRun {
  runId: string                        // Unique run identifier
  filename: string                     // Original file name
  mode: 'auto' | 'manual'              // Harmonization mode
  timestamp: string                    // ISO 8601 timestamp
  totalFields: number                  // Total columns processed
  matchedFields: number                // Successfully mapped columns
  unmatchedFields: number              // Unmapped columns
  avgConfidence: number                // Average confidence 0.0-1.0
  stageBreakdown: {
    stage1: number
    stage2: number
    stage3: number
    stage4: number
    unmatched: number
  }
  mappings: Mapping[]                  // All mappings for this run
}
```

## Mock API Endpoints

All endpoints return realistic mock data. No real backend is required.

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/upload` | POST | Accept file, return run metadata |
| `/api/harmonize` | POST | Process file with mode, return mappings |
| `/api/results/:runId` | GET | Get all mappings for a run |
| `/api/mappings/:id/edit` | POST | Update a mapping |
| `/api/mappings/:id/approve` | POST | Toggle approval status |
| `/api/stats/:runId` | GET | Get run statistics |
| `/api/export/:runId` | POST | Export CSV or mapping report |
| `/api/cbioporter/:runId` | POST | Mock send to cBioPortal |
| `/api/history` | GET | Get list of all runs |
| `/api/history/:runId` | DELETE | Delete a run |

## Feature Details

### Mapping Table Columns

1. **Original Column** - Source data column name
2. **Suggested Field** - Standard ontology field mapping
3. **Confidence Score** - Color-coded 0-100% with visual badges
   - Red: 0-60% (low confidence)
   - Yellow: 60-80% (medium confidence)
   - Green: 80-100% (high confidence)
4. **Stage** - Curation stage (1-4)
   - Stage1: Exact string matching
   - Stage2: Fuzzy string matching
   - Stage3: Semantic/ontology matching
   - Stage4: LLM-assisted matching
5. **Method** - Matching technique used
6. **Edit** - Button to open edit modal
7. **Approve** - Toggle approval checkbox
8. **Actions** - Additional operations

### Filtering & Sorting

- **Confidence Range** - Slider to filter by confidence score (0-100%)
- **Stage Filter** - Select specific stage(s)
- **Unmatched Only** - Toggle to show only unmapped fields
- **Column Sorting** - Click headers to sort by any column

### Quality Dashboard Metrics

- **Total Fields** - Number of columns processed
- **Matched %** - Percentage of successfully mapped columns
- **Average Confidence** - Mean confidence score
- **Confidence Histogram** - Distribution of confidence scores
- **Stage Distribution** - Breakdown of mappings by stage
- **Unmatched Fields** - List of unmapped columns needing attention

### Export Formats

1. **Harmonized CSV**
   - Contains original columns mapped to standard fields
   - Includes confidence scores
   - Ready for downstream analysis

2. **Mapping Report**
   - Detailed text report of all mappings
   - Shows original → suggested field mapping
   - Includes confidence, stage, and method for each mapping

3. **cBioPortal Loader** (Mock)
   - Simulates uploading to cBioPortal
   - Shows success notification
   - In production, would integrate with real cBioPortal API

## Color Theme

Professional clinical/scientific aesthetic with blue/gray color scheme:

- **Primary Blue** - `oklch(0.56 0.15 250)` - Main actions and highlights
- **Neutral Grays** - Light to dark backgrounds and text
- **Accent Red/Orange** - `oklch(0.55 0.2 25)` - Confidence warnings
- **Success Green** - High confidence indicators
- **Semantic Colors** - Intuitive status indicators

## Development Guide

### Adding a New Feature

1. **Define Types** - Add TypeScript interfaces to `lib/types.ts`
2. **Create Mock Data** - Add sample data to `lib/mock-data.ts`
3. **Build Component** - Create React component in `components/`
4. **Integrate** - Wire up in appropriate page
5. **Test** - Verify with mock data and UI interactions

### Debugging

Use console logging with `[v0]` prefix for debugging:

```typescript
console.log("[v0] Mapping data:", mappings);
console.log("[v0] Filter applied:", filters);
```

### Styling Guidelines

- Use Tailwind CSS utility classes
- Reference CSS custom properties for theme colors
- Follow responsive mobile-first approach
- Use shadcn/ui components for consistency

## Deployment

### Vercel (Recommended)

```bash
# Push to GitHub
git push origin main

# Deploy via Vercel dashboard
# Or use Vercel CLI:
vercel deploy
```

### Docker

```bash
# Build image
docker build -t metaharmonizer .

# Run container
docker run -p 3000:3000 metaharmonizer
```

### Environment Variables

Currently, no environment variables are required (all data is mock). For production integration:

- `NEXT_PUBLIC_API_URL` - Backend API base URL
- `API_KEY` - Authentication token
- `DATABASE_URL` - Database connection string

## Performance Considerations

- **Table Optimization** - Virtual scrolling for large datasets (1000+ rows)
- **Chart Rendering** - Recharts handles 1000+ data points efficiently
- **Search Performance** - Debounced search on schema dictionary
- **State Management** - React Context is sufficient for current scale

For larger datasets (10,000+ mappings), consider:
- Server-side pagination
- Database-backed filtering
- Virtual list rendering
- Caching strategies

## Known Limitations

- Mock API returns data instantly (no network latency simulation)
- Data persistence uses local state (not persisted across page reloads)
- No real backend integration
- cBioPortal integration is mock-only
- Single user session (no multi-user support)

## Future Enhancements

- [ ] Real backend API integration
- [ ] Database persistence with PostgreSQL/MongoDB
- [ ] User authentication and multi-user curation
- [ ] Real cBioPortal integration
- [ ] GDC API integration
- [ ] Custom ontology upload
- [ ] Batch processing/scheduling
- [ ] Advanced analytics and reporting
- [ ] Audit logging for curation history
- [ ] Team collaboration features
- [ ] Mobile app version


