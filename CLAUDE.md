# CLAUDE.md - Groves Field Assessment

## Project Snapshot
- Repo path: `C:\Users\abond\repos\Groves Repos\groves-field-assesment`
- Stack: Vite + React 19 + TypeScript + Tailwind CSS v4 + Supabase
- Runtime model: client-only SPA with public Supabase access via anon key
- Entry points: `src/main.tsx` -> `src/App.tsx`
- Current app shell: `App.tsx` toggles between `FormWizard` and `AssessmentHistory` with local React state, not router-based navigation

## Current UI Architecture

### 1. Form Flow
- Main component: `src/components/FormWizard.tsx`
- Form state hook: `src/hooks/useFormState.ts`
- Sections:
  1. `Section1_PropertyInfo`
  2. `Section2_ClientWork`
  3. `Section3_TreeData`
  4. `Section4_SiteAccess`
  5. `Section5_Cleanup`
  6. `Section6_Stumps`
  7. `Section7_Utilities`
  8. `Section8_RiskFlags`
  9. `Section9_Photos`
  10. `Section10_AnalystNotes`
  11. `Section11_Signatures`
- Shared UI helpers: `ProgressIndicator`, `SectionNavigation`
- A client-side UUID is generated once per assessment in `useFormState()` and reused for uploads and persistence

### 2. History Flow
- Active history screen: `src/components/AssessmentHistory.tsx`
- Legacy/unwired component: `src/components/HistoryView.tsx`
- Current history behavior:
  - fetches `assessments` ordered by `"createdAt"` descending
  - fetches `photos` separately for each assessment with `.eq('assessmentId', id)`
  - expandable cards per assessment
  - lightbox preview for photos
  - per-assessment checkbox selection
  - sequential selected-photo downloads using `file-saver`

## Current Data Flow

### Supabase Client
- Canonical client: `src/lib/supabaseClient.ts`
- Re-export shim: `src/lib/supabase.ts`
- Required env vars:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`

### Photos
- Upload UI: `src/components/Section9_Photos.tsx`
- Upload flow:
  - compresses images in-browser with `browser-image-compression`
  - uploads to bucket `supreme-arbor-photos`
  - path format: `{assessmentId}/{normalizedPhotoType}_{photoId}.{ext}`
  - stores public URL back into local form state
- Photo types are defined in `src/types/assessment.ts` as the required six-type checklist

### PDF Generation
- Generator: `src/utils/pdfGenerator.ts`
- Uses `jsPDF`
- Includes:
  - cover page with Groves branding
  - all 11 sections
  - embedded photos by type
  - client and analyst signatures
- Submission flow in `FormWizard.tsx`:
  - generates PDF
  - uploads PDF to `supreme-arbor-documents`
  - auto-downloads PDF locally
  - then inserts an assessment row in Supabase

## Important Schema Reality

### The repo currently contains two different schema assumptions
- `supabase_setup.sql` defines the newer quoted camelCase schema:
  - `assessments."jobId"`, `"clientName"`, `"assessmentDate"`, `"analystName"`, `"treeCount"`, `"createdAt"`
  - `photos."assessmentId"`, `"photoType"`, `"treeReference"`, `"supabaseStorageUrl"`, `"fileName"`
- `AssessmentHistory.tsx` is written against that newer camelCase schema
- `FormWizard.tsx` is still inserting the older snake_case/JSON-shape payload:
  - `jobid`, `clientname`, `property_info`, `client_work`, `tree_data`, `site_access`, `pdf_url`, `photo_count`, etc.

### Practical consequence
- On a fresh database created from `supabase_setup.sql`, `FormWizard.tsx` and `AssessmentHistory.tsx` do not currently agree on the `assessments` schema
- This is the main unresolved data-integrity issue in the repo and should be treated as the first thing to verify before relying on saved-history behavior end-to-end

## Current Types and State
- Core form types live in `src/types/assessment.ts`
- `PHOTO_TYPES`, `FORBIDDEN_KEYWORDS`, cleanup options, work services, and risk flag constants are all defined there
- Default form state is in `useFormState.ts`
- Validation is currently handled inside `FormWizard.tsx`, not in a separate schema layer

## Build and Tooling
- Package manager: npm
- Useful scripts:
  - `npm run dev`
  - `npm run build`
  - `npm run lint`
- `npm run build` passes as of `2026-04-12`
- Current production build still emits a large chunk warning around the main bundle; this is non-blocking but unresolved

## Notes For Future Work
- Treat `AssessmentHistory.tsx` as the current history implementation
- Treat `HistoryView.tsx` as legacy unless it gets rewired explicitly
- Do not trust `Groves_Codebase_Architecture.mmd` as the current source of truth for this repo; it describes a different routed estimate/admin/homeowner application
- Do not trust the previous Supreme Arbor/Vercel account notes as project architecture memory; they were stale for this codebase
