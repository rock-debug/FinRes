import { getGroqModel, runAgentLlm } from './llm.js';
import { DEVILS_ADVOCATE_PROMPT } from '../prompts/devils-advocate.js';
import { getMockCritique } from '../utils/mock-data.js';

export async function devilsAdvocateNode(state) {
  console.log("[Devil's Advocate] Running critique...");
  const companyName = state.companyName;

  const scopeContext = state.analysisScope === 'segment' && state.selectedSegments
    ? `Scope: SEGMENT-LEVEL analysis. Focus specifically on these segments: ${state.selectedSegments.join(", ")}.`
    : `Scope: FULL CONSOLIDATED company-level analysis.`;

  const userPrompt = `
Company Name: ${companyName}
Ticker: ${state.companyTicker || "Private"}
${scopeContext}

Reports gathered:
1. Financials: ${JSON.stringify(state.financialReport, null, 2)}
2. Market/Competitors: ${JSON.stringify(state.marketReport, null, 2)}
3. Qualitative/Management: ${JSON.stringify(state.qualitativeReport, null, 2)}
`;

  const report = await runAgentLlm({
    modelGetter: getGroqModel,
    systemPrompt: DEVILS_ADVOCATE_PROMPT,
    userPrompt,
    fallbackGenerator: () => getMockCritique(companyName, state.companyTicker, state.selectedSegments),
    agentName: "Devil's Advocate"
  });

  return {
    devilsAdvocateReport: report,
    completedAgents: ['devils_advocate']
  };
}
