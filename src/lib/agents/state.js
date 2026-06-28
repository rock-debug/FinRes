import { Annotation } from "@langchain/langgraph";

// Root state annotation representing the schema of the LangGraph state
export const StateAnnotation = Annotation.Root({
  // Inputs
  companyName: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => ""
  }),
  companyTicker: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),
  isPublicCompany: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => true
  }),
  exchange: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),

  // Segment Scopes
  analysisScope: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => "full" // "full" or "segment"
  }),
  selectedSegments: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),
  segmentDetails: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),

  // Agent outputs
  financialReport: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),
  marketReport: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),
  qualitativeReport: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),
  devilsAdvocateReport: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),

  // Shared sources with reducer to merge outputs from parallel paths
  sources: Annotation({
    reducer: (x, y) => {
      // De-duplicate sources by URL
      const merged = [...x, ...y];
      const seen = new Set();
      return merged.filter(item => {
        if (!item.url) return true;
        if (seen.has(item.url)) return false;
        seen.add(item.url);
        return true;
      });
    },
    default: () => []
  }),

  // Final Synthesis
  pillarScores: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),
  finalVerdict: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),
  groundingCheck: Annotation({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),

  // Metadata/flow tracking
  errors: Annotation({
    reducer: (x, y) => x.concat(y),
    default: () => []
  }),
  completedAgents: Annotation({
    reducer: (x, y) => {
      const merged = [...x, ...y];
      return [...new Set(merged)];
    },
    default: () => []
  })
});
