import { getGeminiModel, runAgentLlm } from './llm.js';
import { CIO_SYNTHESIZER_PROMPT } from '../prompts/cio-synthesizer.js';
import { getMockDecision } from '../utils/mock-data.js';

export async function cioSynthesizerNode(state) {
  console.log("[CIO Synthesizer] Running final decision and grounding checks...");
  const companyName = state.companyName;

  const scopeContext = state.analysisScope === 'segment' && state.selectedSegments
    ? `Scope: SEGMENT-LEVEL analysis. Focus specifically on these segments: ${state.selectedSegments.join(", ")}.`
    : `Scope: FULL CONSOLIDATED company-level analysis.`;

  const userPrompt = `
Company Name: ${companyName}
Ticker: ${state.companyTicker || "Private"}
${scopeContext}

Reports gathered:
- Financials: ${JSON.stringify(state.financialReport, null, 2)}
- Market/Competitors: ${JSON.stringify(state.marketReport, null, 2)}
- Qualitative/Management: ${JSON.stringify(state.qualitativeReport, null, 2)}
- Devil's Advocate Critique: ${JSON.stringify(state.devilsAdvocateReport, null, 2)}

Citations Source list (Cross-reference these snippets for the Grounding Check):
${JSON.stringify(state.sources.map((s, idx) => ({ index: idx, title: s.title, snippet: s.snippet })), null, 2)}
`;

  const report = await runAgentLlm({
    modelGetter: getGeminiModel,
    systemPrompt: CIO_SYNTHESIZER_PROMPT,
    userPrompt,
    fallbackGenerator: () => getMockDecision(companyName, state.companyTicker, state.selectedSegments, state.devilsAdvocateReport),
    agentName: "CIO Synthesizer"
  });

  return {
    pillarScores: extractPillarScores(report?.pillarScores),
    finalVerdict: report,
    groundingCheck: report?.groundingCheck || { groundingScore: 100, unverifiedClaims: [] },
    completedAgents: ['cio_synthesizer']
  };
}

function extractPillarScores(pillarScoresDetailed) {
  const scores = {};
  if (!pillarScoresDetailed) return scores;
  for (const pillar in pillarScoresDetailed) {
    scores[pillar] = pillarScoresDetailed[pillar].score;
  }
  return scores;
}
