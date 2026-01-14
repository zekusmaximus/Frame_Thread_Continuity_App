# Frame-Thread Continuity Engine

Client-side Next.js app that analyzes a manuscript plus a structured metadata JSON to generate continuity deliverables (timeline, POV map, reports, CSV, roadmap).

## Requirements

- Node.js 18+ (or 20+)
- npm, pnpm, or bun

## Setup

```bash
npm install
```

## Run

```bash
npm run dev
```

Open `http://localhost:3000`.

## How To Use

1. Paste your manuscript text into the left textarea.
2. Paste the metadata JSON into the right textarea.
3. Click "Process Manuscript".
4. Review tabs and download deliverables as needed.

Tip: Click "Load Example Data" to populate a working sample.

## Metadata Format

The app validates metadata using a schema. Required fields:

```json
{
  "frame_narrative_structure": {
    "opening_frame": "Chapter 1 rooftop confrontation",
    "opening_date": "March 2024",
    "historical_chapters_occur": "Within Silas's consciousness",
    "closing_frame": "Chapter 22",
    "closing_date": "Same day"
  },
  "lilith_arc": {
    "motivation": "Lilith races to stop enlightenment",
    "timeline": [
      {
        "chapter": 1,
        "lilith_state": "DESPERATE",
        "action": "Realizes the rooftop confrontation is imminent",
        "knowledge": "He is moments away from enlightenment",
        "escalation_trigger": "Time compression"
      }
    ]
  },
  "intervention_catalog": [
    {
      "incarnation": "Chandra",
      "chapter": 5,
      "action": "Creates parallel records; plants doubt",
      "outcome": "BACKFIRE",
      "lilith_observation": "Chandra becomes more paranoid"
    }
  ],
  "pov_shifts": {
    "pattern": "Manchester scenes clustered at chapter breaks",
    "current_markers": "Line breaks only",
    "proposed_markers": "*** *** ***"
  }
}
```

## Outputs

- Dual Timeline (HTML)
- POV Cartography (HTML)
- Continuity Report (Markdown)
- Intervention Matrix (CSV)
- Revision Roadmap (Markdown)

Each tab has a Download button to save the generated deliverable.

## Scripts

- `npm run dev` - start local dev server
- `npm run build` - production build
- `npm run start` - run production build
- `npm run lint` - run ESLint
- `npm run typecheck` - run TypeScript checks

## Security Notes

- HTML deliverables are sanitized before being rendered or downloaded, but you should still treat input as untrusted.
- The app runs fully in the browser; no manuscript content is sent to a server.
