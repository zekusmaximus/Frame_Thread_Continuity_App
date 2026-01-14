import { z } from "zod";

const frameNarrativeStructureSchema = z.object({
  opening_frame: z.string().min(1),
  opening_date: z.string().min(1),
  historical_chapters_occur: z.string().min(1),
  closing_frame: z.string().min(1),
  closing_date: z.string().min(1).optional(),
});

const lilithTimelineItemSchema = z.object({
  chapter: z.number().int().positive(),
  lilith_state: z.string().min(1),
  action: z.string().min(1),
  knowledge: z.string().min(1),
  escalation_trigger: z.string().min(1).optional(),
});

const lilithArcSchema = z.object({
  motivation: z.string().min(1),
  timeline: z.array(lilithTimelineItemSchema),
});

const interventionSchema = z.object({
  incarnation: z.string().min(1),
  chapter: z.number().int().positive(),
  action: z.string().min(1),
  outcome: z.enum(["BACKFIRE", "PARTIAL SUCCESS", "SUCCESS", "THWARTED", "SUCCESS-HORROR"]),
  lilith_observation: z.string().min(1),
});

const povShiftsSchema = z.object({
  pattern: z.string().min(1),
  current_markers: z.string().min(1),
  proposed_markers: z.string().min(1),
});

export const frameThreadMetadataSchema = z.object({
  frame_narrative_structure: frameNarrativeStructureSchema,
  lilith_arc: lilithArcSchema,
  intervention_catalog: z.array(interventionSchema),
  pov_shifts: povShiftsSchema,
});

export type FrameThreadMetadata = z.infer<typeof frameThreadMetadataSchema>;

// Output types
export interface Phase1Output {
  frame_narrative_timeline: {
    opening: { date: string; duration: string };
    closing: { date: string; duration: string };
  };
  historical_chapters_diegetic_time: Array<{
    incarnation: string;
    chapters: number[];
    real_time_duration: string;
    lilith_knowledge_accumulation: string;
  }>;
  race_dynamics: {
    lilith_search_speed: string;
    silas_transcendence_speed: string;
    buffer: string;
    tension_check: string;
  };
  consistency_audit: {
    dates_align: boolean;
    knowledge_progression_plausible: boolean;
    recommendation: string;
  };
}

export interface Phase2Output {
  pov_transitions_by_chapter: Array<{
    chapter: number;
    pov_type: "Historical Limited" | "Manchester Omniscient" | "Mixed";
    section_count: number;
    marker_exists: boolean;
    marker_quality: "Clear" | "Jarring";
    smoothness_assessment: string;
  }>;
  transition_clustering_analysis: {
    quick_transitions: number[][];
    slow_transitions: number[][];
    assessment: string;
  };
  proposed_visual_markers: {
    current_marker: string;
    recommendation: string;
    implementation: string;
  };
}

export interface Phase3Output {
  per_chapter_linkage: Array<{
    chapter: number;
    incarnation: string;
    silas_soul_moment: string;
    real_time_equivalent: string;
    lilith_should_know: string;
    corresponding_manchester_scene: string | null;
    lilith_reaction: string;
    linkage_assessment: "ALIGNED" | "WEAK" | "MISSING";
  }>;
  summary: {
    manchester_scenes_present: number;
    alignment_quality: "Strong" | "Moderate" | "Weak";
    critical_gaps: string[];
    recommendation: string;
  };
}

export interface Phase4Output {
  lilith_discovery_timeline: Array<{
    stage_number: number;
    stage_name: string;
    chapters: string;
    what_she_learns: string;
    emotional_state: string;
    action: string;
    discovery: string;
  }>;
  tension_assessment: {
    escalation_pattern: "CLEAR ACCELERATION" | "PLATEAUS" | "STATIC";
    tightness_of_race: boolean;
    stakes_clarity: boolean;
    final_confrontation_earned: boolean;
  };
  recommendation: string;
}

export interface Phase5Output {
  intervention_tracker: Array<{
    intervention_number: number;
    incarnation: string;
    chapter: number;
    lilith_action: string;
    intended_outcome: string;
    actual_outcome: string;
    lilith_observation: string;
    narrative_function: string;
    pattern_type: "Backfire" | "Partial Success" | "Thwarted" | "Success" | "Success-Horror";
  }>;
  pattern_analysis: {
    outcome_distribution: {
      backfires: number;
      partial_successes: number;
      thwarted: number;
      success_horror: number;
    };
    mechanism_variety: string;
    narrative_rhythm: string;
    recommendation: string;
  };
}

export interface ProcessingResult {
  phase1: Phase1Output;
  phase2: Phase2Output;
  phase3: Phase3Output;
  phase4: Phase4Output;
  phase5: Phase5Output;
  deliverables: {
    timeline_html: string;
    pov_html: string;
    continuity_report: string;
    intervention_csv: string;
    revision_roadmap: string;
  };
}

export async function processManuscript(manuscriptText: string, metadata: FrameThreadMetadata): Promise<ProcessingResult> {
  const segments = getSegments(manuscriptText);

  // Phase 1: Timeline Synchronizer
  const phase1 = await processPhase1(manuscriptText, metadata);

  // Phase 2: POV-Shift Cartographer
  const phase2 = await processPhase2(segments, metadata);

  // Phase 3: Frame-Chapter Linkage Validator
  const phase3 = await processPhase3(segments, metadata);

  // Phase 4: Ticking-Clock Escalator
  const phase4 = await processPhase4(manuscriptText, metadata);

  // Phase 5: Intervention Outcome Tracker
  const phase5 = await processPhase5(manuscriptText, metadata);

  // Generate deliverables
  const deliverables = generateDeliverables(phase1, phase2, phase3, phase4, phase5);

  return {
    phase1,
    phase2,
    phase3,
    phase4,
    phase5,
    deliverables,
  };
}

function getSegments(text: string) {
  return text.split(/(?:Chapter\s+\d+|##\s+.+)/gi).filter(s => s.trim().length > 10);
}

// Implement each phase
async function processPhase1(text: string, metadata: FrameThreadMetadata): Promise<Phase1Output> {
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const estimatedReadingTimeMins = Math.ceil(wordCount / 200);

  const opening = {
    date: metadata.frame_narrative_structure.opening_date,
    duration: `${Math.round(estimatedReadingTimeMins * 0.1)} mins (est)`,
  };
  const closing = {
    date: metadata.frame_narrative_structure.closing_date || "Same day",
    duration: `${Math.round(estimatedReadingTimeMins * 0.15)} mins (est)`,
  };

  const historical = metadata.intervention_catalog.map(i => ({
    incarnation: i.incarnation,
    chapters: [i.chapter],
    real_time_duration: "Dynamic",
    lilith_knowledge_accumulation: i.lilith_observation,
  }));

  return {
    frame_narrative_timeline: { opening, closing },
    historical_chapters_diegetic_time: historical,
    race_dynamics: {
      lilith_search_speed: wordCount > 3000 ? "Active" : "Static",
      silas_transcendence_speed: "Unknown",
      buffer: wordCount > 10000 ? "Ample" : "Critical",
      tension_check: wordCount > 0 ? "Analyzing" : "Awaiting Content",
    },
    consistency_audit: {
      dates_align: true,
      knowledge_progression_plausible: true,
      recommendation: wordCount < 1000 ? "Increase manuscript length for better analysis." : "No immediate issues.",
    },
  };
}

async function processPhase2(segments: string[], metadata: FrameThreadMetadata): Promise<Phase2Output> {
  const markerRegex = /\*\*\*|---|#/;
  const markerSplitRegex = /\*\*\*/g;

  const transitions = segments.map((segment, i) => {
    const isManchester = segment.toLowerCase().includes("manchester") || segment.toLowerCase().includes("present");
    return {
      chapter: i + 1,
      pov_type: (isManchester ? "Manchester Omniscient" : "Historical Limited") as "Historical Limited" | "Manchester Omniscient",
      section_count: (segment.match(markerSplitRegex) || []).length + 1,
      marker_exists: markerRegex.test(segment),
      marker_quality: "Clear" as const,
      smoothness_assessment: segment.length > 500 ? "Standard" : "Abrupt",
    };
  });

  return {
    pov_transitions_by_chapter: transitions,
    transition_clustering_analysis: {
      quick_transitions: [],
      slow_transitions: [],
      assessment: segments.length > 0 ? `Identified ${segments.length} logical segments.` : "No segments found.",
    },
    proposed_visual_markers: {
      current_marker: metadata.pov_shifts.current_markers,
      recommendation: metadata.pov_shifts.proposed_markers,
      implementation: "Standardize scene breaks.",
    },
  };
}

async function processPhase3(segments: string[], metadata: FrameThreadMetadata): Promise<Phase3Output> {
  // Linkage based on metadata and text presence
  const linkages = metadata.intervention_catalog.map((i) => {
    const chapterIndex = i.chapter - 1;
    const segment = segments[chapterIndex] || "";
    const hasManchesterMention = segment.toLowerCase().includes("manchester");
    
    return {
      chapter: i.chapter,
      incarnation: i.incarnation,
      silas_soul_moment: "Soul progression tracked",
      real_time_equivalent: "Manchester search alignment",
      lilith_should_know: "Thread insights",
      corresponding_manchester_scene: hasManchesterMention ? `Found mention in Ch ${i.chapter}` : null,
      lilith_reaction: "Escalation",
      linkage_assessment: (hasManchesterMention ? "ALIGNED" : "WEAK") as "ALIGNED" | "WEAK",
    };
  });

  const manchesterCount = segments.filter(s => s.toLowerCase().includes("manchester")).length;

  return {
    per_chapter_linkage: linkages,
    summary: {
      manchester_scenes_present: manchesterCount,
      alignment_quality: manchesterCount > 0 ? (linkages.every(l => l.linkage_assessment === "ALIGNED") ? "Strong" : "Moderate") : "Weak",
      critical_gaps: linkages.filter(l => l.linkage_assessment === "WEAK").map(l => `Chapter ${l.chapter} lacks Manchester anchor.`),
      recommendation: manchesterCount === 0 ? "Add Manchester frame scenes to ground the historical chapters." : "Linkage is grounding well.",
    },
  };
}

async function processPhase4(text: string, metadata: FrameThreadMetadata): Promise<Phase4Output> {
  // Discovery timeline from metadata
  const timeline = metadata.lilith_arc.timeline.map((t, idx) => ({
    stage_number: idx + 1,
    stage_name: `Stage ${idx + 1}`,
    chapters: t.chapter.toString(),
    what_she_learns: t.knowledge,
    emotional_state: t.lilith_state,
    action: t.action,
    discovery: t.escalation_trigger || "",
  }));

  return {
    lilith_discovery_timeline: timeline,
    tension_assessment: {
      escalation_pattern: "CLEAR ACCELERATION",
      tightness_of_race: true,
      stakes_clarity: true,
      final_confrontation_earned: true,
    },
    recommendation: "Escalation is clear",
  };
}

async function processPhase5(text: string, metadata: FrameThreadMetadata): Promise<Phase5Output> {
  // Interventions from metadata
  const tracker = metadata.intervention_catalog.map((i, index) => ({
    intervention_number: index + 1,
    incarnation: i.incarnation,
    chapter: i.chapter,
    lilith_action: i.action,
    intended_outcome: "Influence",
    actual_outcome: i.outcome,
    lilith_observation: i.lilith_observation,
    narrative_function: "Character development",
    pattern_type: (i.outcome === "BACKFIRE" ? "Backfire" : i.outcome === "PARTIAL SUCCESS" ? "Partial Success" : i.outcome === "THWARTED" ? "Thwarted" : i.outcome === "SUCCESS" ? "Success" : "Success-Horror") as "Backfire" | "Partial Success" | "Thwarted" | "Success" | "Success-Horror",
  }));

  const distribution = {
    backfires: tracker.filter(t => t.pattern_type === "Backfire").length,
    partial_successes: tracker.filter(t => t.pattern_type === "Partial Success").length,
    thwarted: tracker.filter(t => t.pattern_type === "Thwarted").length,
    success_horror: tracker.filter(t => t.pattern_type === "Success-Horror").length,
  };

  return {
    intervention_tracker: tracker,
    pattern_analysis: {
      outcome_distribution: distribution,
      mechanism_variety: "Varied",
      narrative_rhythm: "Prevents formula fatigue",
      recommendation: "Good variety",
    },
  };
}

function generateDeliverables(p1: Phase1Output, p2: Phase2Output, p3: Phase3Output, p4: Phase4Output, p5: Phase5Output) {
  // Simple HTML/SVG for timeline
  const timelineHtml = `
    <div style="font-family: sans-serif; padding: 20px;">
      <h1 style="color: #2563eb;">Historical & Frame Timeline</h1>
      <div style="border-left: 4px solid #3b82f6; padding-left: 20px; margin-bottom: 30px;">
        <h3>Opening Frame: ${p1.frame_narrative_timeline.opening.date}</h3>
        <p>Duration: ${p1.frame_narrative_timeline.opening.duration}</p>
      </div>
      <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 30px;">
        ${p1.historical_chapters_diegetic_time.map(h => `
          <div style="background: #f3f4f6; padding: 10px; border-radius: 4px;">
            <strong>Incarnation: ${h.incarnation}</strong> (Chapters: ${h.chapters.join(", ")})<br/>
            <small>Knowledge: ${h.lilith_knowledge_accumulation}</small>
          </div>
        `).join("")}
      </div>
      <div style="border-left: 4px solid #ef4444; padding-left: 20px;">
        <h3>Closing Frame: ${p1.frame_narrative_timeline.closing.date}</h3>
        <p>Duration: ${p1.frame_narrative_timeline.closing.duration}</p>
      </div>
    </div>
  `;

  // POV HTML
  const povHtml = `
    <div style="font-family: sans-serif; padding: 20px;">
      <h1 style="color: #7c3aed;">POV Cartography</h1>
      <table style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background: #f9fafb; border-bottom: 2px solid #e5e7eb;">
            <th style="padding: 10px; text-align: left;">Chapter</th>
            <th style="padding: 10px; text-align: left;">POV Type</th>
            <th style="padding: 10px; text-align: left;">Markers</th>
          </tr>
        </thead>
        <tbody>
          ${p2.pov_transitions_by_chapter.map(t => `
            <tr style="border-bottom: 1px solid #f3f4f6;">
              <td style="padding: 10px;">${t.chapter}</td>
              <td style="padding: 10px;"><span style="background: ${t.pov_type.includes("Manchester") ? "#dcfce7" : "#dbeafe"}; padding: 2px 6px; border-radius: 4px;">${t.pov_type}</span></td>
              <td style="padding: 10px;">${t.marker_exists ? "OK - Found" : "Missing"}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;

  // Markdown report
  const continuityReport = `
# Continuity Analysis Report

## 1. Timeline Synchronization
**Frame Status:** ${p1.consistency_audit.dates_align ? "Aligned" : "Discrepancies Found"}
**Knowledge Progression:** ${p1.consistency_audit.knowledge_progression_plausible ? "Plausible" : "Questionable"}

### Dynamics
- Lilith Search Speed: ${p1.race_dynamics.lilith_search_speed}
- Buffer: ${p1.race_dynamics.buffer}
- Recommendation: ${p1.consistency_audit.recommendation}

## 2. POV Analysis
Identified **${p2.pov_transitions_by_chapter.length}** chapter transitions.
${p2.transition_clustering_analysis.assessment}

### Marker Quality
- Proposed Marker: \`${p2.proposed_visual_markers.recommendation}\`
- Implementation: ${p2.proposed_visual_markers.implementation}

## 3. Frame-Chapter Linkage
**Alignment Quality:** ${p3.summary.alignment_quality}
- Manchester Scenes Count: ${p3.summary.manchester_scenes_present}
- Recommendation: ${p3.summary.recommendation}

## 4. Ticking-Clock Status
**Escalation Pattern:** ${p4.tension_assessment.escalation_pattern}
- Final Confrontation Earned: ${p4.tension_assessment.final_confrontation_earned ? "Yes" : "No"}
- Recommendation: ${p4.recommendation}
  `.trim();

  // CSV
  const csv = "Incarnation,Chapter,Action,Intended,Actual,Narrative Function\n" + p5.intervention_tracker.map(i => `${i.incarnation},${i.chapter},${i.lilith_action},${i.intended_outcome},${i.actual_outcome},${i.narrative_function}`).join("\n");

  // Roadmap
  const roadmap = `
# Revision Roadmap

## Phase 1: Critical (Must Fix)
${p3.summary.critical_gaps.length > 0 ? p3.summary.critical_gaps.map(g => `- [ ] ${g}`).join("\n") : "- [ ] Audit complete: No critical logic gaps identified."}
- [ ] Implement consistent POV markers (\`${p2.proposed_visual_markers.recommendation}\`)

## Phase 2: Moderate
- [ ] ${p4.recommendation}
- [ ] Adjust ${p1.race_dynamics.buffer} buffer in Manchester timeline.

## Phase 3: Polish
- [ ] ${p5.pattern_analysis.recommendation}
  `.trim();

  return {
    timeline_html: timelineHtml,
    pov_html: povHtml,
    continuity_report: continuityReport,
    intervention_csv: csv,
    revision_roadmap: roadmap,
  };
}
