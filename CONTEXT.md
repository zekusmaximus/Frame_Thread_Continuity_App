# Frame-Thread Continuity Engine

## Project Purpose
The Frame-Thread Continuity Engine is a Next.js web application designed to analyze and validate frame narratives in manuscripts, specifically ensuring logical escalation in present-day Manchester frame narratives alongside historical soul progression. It tracks POV shifts, validates linkages, and manages temporal mechanics for stories involving characters like Lilith searching for Silas across lifetimes.

## Key Features
- **Manuscript Analysis**: Processes full manuscript text and metadata to perform 5-phase analysis.
- **Timeline Synchronization**: Extracts temporal references and maps timelines for consistency.
- **POV Shift Tracking**: Identifies and recommends markers for point-of-view transitions.
- **Frame-Chapter Linkage Validation**: Ensures historical chapters align with frame narrative escalations.
- **Ticking-Clock Escalation**: Assesses urgency and discovery progression.
- **Intervention Outcome Tracking**: Catalogs and analyzes Lilith's interventions with varied outcomes.
- **Visual Deliverables**: Generates interactive timelines, POV cartography, and reports.
- **Downloadable Outputs**: Provides CSV, Markdown, and HTML deliverables.

## Architectural Decisions
- **Framework**: Next.js 15 with React 19 for server-side rendering and modern React features.
- **Language**: TypeScript for type safety.
- **Styling**: Tailwind CSS v4 for utility-first styling.
- **Package Manager**: Bun for fast installs and runs.
- **Processing**: Client-side JavaScript for analysis, no backend required.
- **Components**: Modular React components for inputs, processing, and outputs.
- **Data Handling**: JSON parsing for metadata, regex and string processing for manuscript analysis.

## Major Changes
- Initial setup: Basic Next.js structure with Tailwind.
- Added processing logic for 5 analysis phases.
- Implemented visual components for timelines and reports.
- Added download functionality for deliverables.

## Usage
1. Input full manuscript text and frame_thread_metadata JSON.
2. Click "Process Manuscript" to run analysis.
3. View results in tabs: Timeline, POV Cartography, Continuity Report, Intervention Matrix, Revision Roadmap.
4. Download deliverables as needed.