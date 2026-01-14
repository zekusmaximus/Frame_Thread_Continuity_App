"use client";

import { useState } from "react";
import { processManuscript } from "./process";

interface Results {
  phase1: unknown;
  phase2: unknown;
  phase3: unknown;
  phase4: unknown;
  phase5: unknown;
  deliverables: {
    timeline_html: string;
    pov_html: string;
    continuity_report: string;
    intervention_csv: string;
    revision_roadmap: string;
  };
}

function Tabs({ results }: { results: Results }) {
  const [activeTab, setActiveTab] = useState("timeline");

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: "timeline", label: "Dual Timeline", content: <div dangerouslySetInnerHTML={{ __html: results.deliverables.timeline_html }} />, download: () => downloadFile(results.deliverables.timeline_html, "timeline.html", "text/html") },
    { id: "pov", label: "POV Cartography", content: <div dangerouslySetInnerHTML={{ __html: results.deliverables.pov_html }} />, download: () => downloadFile(results.deliverables.pov_html, "pov.html", "text/html") },
    { id: "report", label: "Continuity Report", content: <pre className="whitespace-pre-wrap">{results.deliverables.continuity_report}</pre>, download: () => downloadFile(results.deliverables.continuity_report, "continuity_report.md", "text/markdown") },
    { id: "csv", label: "Intervention Matrix", content: <pre>{results.deliverables.intervention_csv}</pre>, download: () => downloadFile(results.deliverables.intervention_csv, "intervention_matrix.csv", "text/csv") },
    { id: "roadmap", label: "Revision Roadmap", content: <pre className="whitespace-pre-wrap">{results.deliverables.revision_roadmap}</pre>, download: () => downloadFile(results.deliverables.revision_roadmap, "revision_roadmap.md", "text/markdown") },
  ];

  return (
    <div>
      <div className="flex border-b mb-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 ${activeTab === tab.id ? "border-b-2 border-blue-500" : ""}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mb-4">
        <button onClick={tabs.find(t => t.id === activeTab)?.download} className="px-4 py-2 bg-green-500 text-white rounded">
          Download {tabs.find(t => t.id === activeTab)?.label}
        </button>
      </div>
      <div className="bg-white p-4 rounded">
        {tabs.find(t => t.id === activeTab)?.content}
      </div>
    </div>
  );
}

export default function Home() {
  const [manuscriptText, setManuscriptText] = useState("");
  const [metadataText, setMetadataText] = useState("");
  const [results, setResults] = useState<Results | null>(null);
  const [loading, setLoading] = useState(false);

  const handleProcess = async () => {
    setLoading(true);
    try {
      const metadata = JSON.parse(metadataText);
      const result = await processManuscript(manuscriptText, metadata);
      setResults(result);
    } catch (error) {
      alert("Error processing: " + (error as Error).message);
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-8">Frame-Thread Continuity Engine</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-medium mb-2">Manuscript Text</label>
          <textarea
            className="w-full h-64 p-2 border rounded"
            value={manuscriptText}
            onChange={(e) => setManuscriptText(e.target.value)}
            placeholder="Paste full manuscript text here..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Frame Thread Metadata (JSON)</label>
          <textarea
            className="w-full h-64 p-2 border rounded"
            value={metadataText}
            onChange={(e) => setMetadataText(e.target.value)}
            placeholder="Paste metadata JSON here..."
          />
        </div>
      </div>
      <div className="mb-4">
        <button
          onClick={() => {
            setManuscriptText("[Full manuscript content]");
            setMetadataText(JSON.stringify({
              frame_narrative_structure: {
                opening_frame: "Chapter 1 (Stewart lecture + rooftop confrontation)",
                opening_date: "March 2024",
                historical_chapters_occur: "Within Silas's consciousness during rooftop collapse",
                closing_frame: "Chapter 22 (present-day Manchester)",
                closing_date: "Same day, 6 hours later"
              },
              lilith_arc: {
                motivation: "Silas approaching enlightenment. Lilith searches Manchester while threading backward through his lives.",
                timeline: [
                  {
                    chapter: 1,
                    lilith_state: "DESPERATE",
                    action: "Realizes Silas is on rooftop about to transcend",
                    knowledge: "He's moments away from enlightenment"
                  },
                  {
                    chapter: 19,
                    lilith_state: "PANICKED",
                    action: "Jean resists her; agency moment triggers alarm",
                    escalation_trigger: "Silas is gaining control faster than expected"
                  }
                ]
              },
              intervention_catalog: [
                {
                  incarnation: "Chandra",
                  chapter: 5,
                  action: "Creates parallel records; plants doubt",
                  outcome: "BACKFIRE",
                  lilith_observation: "Chandra becomes MORE paranoid"
                }
              ],
              pov_shifts: {
                pattern: "Manchester scenes clustered at chapter breaks",
                current_markers: "Line breaks only",
                proposed_markers: "※ ※ ※"
              }
            }, null, 2));
          }}
          className="px-4 py-2 bg-gray-500 text-white rounded mr-4"
        >
          Load Example Data
        </button>
        <button
          onClick={handleProcess}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          {loading ? "Processing..." : "Process Manuscript"}
        </button>
      </div>
      {results && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Results</h2>
          <Tabs results={results} />
        </div>
      )}
    </main>
  );
}
