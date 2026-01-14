"use client";

import { useState } from "react";
import { processManuscript, type ProcessingResult } from "./process";

/**
 * Simple client-side sanitizer as a security measure against XSS in deliverables.
 * In a production app, use a dedicated library like DOMPurify.
 */
function sanitizeHtml(html: string): string {
  if (typeof window === "undefined") return html;
  const temp = document.createElement("div");
  temp.innerHTML = html;
  
  // Remove script tags
  const scripts = temp.getElementsByTagName("script");
  for (let i = scripts.length - 1; i >= 0; i--) {
    scripts[i].parentNode?.removeChild(scripts[i]);
  }
  
  // Remove on* event handlers
  const allElements = temp.getElementsByTagName("*");
  for (let i = 0; i < allElements.length; i++) {
    const attrs = allElements[i].attributes;
    for (let j = attrs.length - 1; j >= 0; j--) {
      if (attrs[j].name.startsWith("on")) {
        allElements[i].removeAttribute(attrs[j].name);
      }
    }
  }
  
  return temp.innerHTML;
}

function Tabs({ results }: { results: ProcessingResult }) {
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
    { 
      id: "timeline", 
      label: "Dual Timeline", 
      content: <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(results.deliverables.timeline_html) }} />, 
      download: () => downloadFile(results.deliverables.timeline_html, "timeline.html", "text/html") 
    },
    { 
      id: "pov", 
      label: "POV Cartography", 
      content: <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(results.deliverables.pov_html) }} />, 
      download: () => downloadFile(results.deliverables.pov_html, "pov.html", "text/html") 
    },
    { 
      id: "report", 
      label: "Continuity Report", 
      content: <pre className="whitespace-pre-wrap text-sm font-mono bg-gray-100 p-4 rounded">{results.deliverables.continuity_report}</pre>, 
      download: () => downloadFile(results.deliverables.continuity_report, "continuity_report.md", "text/markdown") 
    },
    { 
      id: "csv", 
      label: "Intervention Matrix", 
      content: <pre className="text-sm border p-4 bg-gray-50 overflow-auto">{results.deliverables.intervention_csv}</pre>, 
      download: () => downloadFile(results.deliverables.intervention_csv, "intervention_matrix.csv", "text/csv") 
    },
    { 
      id: "roadmap", 
      label: "Revision Roadmap", 
      content: <pre className="whitespace-pre-wrap text-sm font-mono bg-blue-50 p-4 rounded border-l-4 border-blue-500">{results.deliverables.revision_roadmap}</pre>, 
      download: () => downloadFile(results.deliverables.revision_roadmap, "revision_roadmap.md", "text/markdown") 
    },
  ];

  const currentTab = tabs.find(t => t.id === activeTab) || tabs[0];

  return (
    <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
      <div className="flex border-b bg-gray-50 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id 
                ? "bg-white border-b-2 border-blue-500 text-blue-600" 
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800">{currentTab.label}</h3>
          <button 
            onClick={currentTab.download} 
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d=" household 4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Download {currentTab.id.toUpperCase()}
          </button>
        </div>
        <div className="min-h-[400px]">
          {currentTab.content}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [manuscriptText, setManuscriptText] = useState("");
  const [metadataText, setMetadataText] = useState("");
  const [results, setResults] = useState<ProcessingResult| null>(null);
  const [loading, setLoading] = useState(false);

  const handleProcess = async () => {
    // Input validation
    if (!manuscriptText.trim()) {
      alert("Validation Error: Please paste your manuscript text.");
      return;
    }
    if (!metadataText.trim()) {
      alert("Validation Error: Please paste your frame thread metadata JSON.");
      return;
    }

    setLoading(true);
    try {
      let metadata;
      try {
        metadata = JSON.parse(metadataText);
      } catch (e) {
        throw new Error("Invalid Metadata JSON. Please check your syntax.");
      }

      const result = await processManuscript(manuscriptText, metadata);
      setResults(result);
    } catch (error) {
      alert("Processing failed: " + (error as Error).message);
    } finally {
      setLoading(false);
    }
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
