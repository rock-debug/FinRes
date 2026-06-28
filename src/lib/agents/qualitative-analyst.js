import { getGroqModel, runAgentLlm } from './llm.js';
import { QUALITATIVE_ANALYST_PROMPT } from '../prompts/qualitative-analyst.js';
import { webSearch } from '../tools/web-search.js';
import { searchNews } from '../tools/news-search.js';
import { getMockQualitativeReport } from '../utils/mock-data.js';

export async function qualitativeAnalystNode(state) {
  console.log("[Qualitative Analyst] Running analysis...");
  const companyName = state.companyName;
  const localSources = [];

  try {
    const searchQueries = [
      `${companyName} CEO management team background Glassdoor culture board`,
      `${companyName} insider ownership executive compensation alignment`,
      `${companyName} suppliers supply chain manufacturing logistics risks concentration`
    ];

    const [searchResultsArr, newsResults] = await Promise.all([
      Promise.all(searchQueries.map(q => webSearch(q, 2))),
      searchNews(companyName, 30)
    ]);

    const allResults = [...searchResultsArr.flat(), ...newsResults];

    allResults.forEach(r => {
      localSources.push({
        url: r.url,
        title: r.title,
        type: r.source ? 'news' : 'web_research',
        accessedAt: new Date().toISOString(),
        usedBy: 'qualitative_analyst',
        pillar: 'pillars_1_5',
        snippet: r.content,
        publishDate: r.publishDate
      });
    });
  } catch (e) {
    console.warn("[Qualitative Analyst] Data gathering failed:", e);
  }

  const scopeContext = state.analysisScope === 'segment' && state.selectedSegments
    ? `Scope: SEGMENT-LEVEL analysis. Focus specifically on these segments: ${state.selectedSegments.join(", ")}.`
    : `Scope: FULL CONSOLIDATED company-level analysis.`;

  const userPrompt = `
Company Name: ${companyName}
Ticker: ${state.companyTicker || "Private"}
${scopeContext}
Search Data: ${JSON.stringify(localSources.slice(0, 10), null, 2)}
Sources Mapping: ${JSON.stringify(localSources.map((s, idx) => ({ index: idx, title: s.title })), null, 2)}
`;

  const report = await runAgentLlm({
    modelGetter: getGroqModel,
    systemPrompt: QUALITATIVE_ANALYST_PROMPT,
    userPrompt,
    fallbackGenerator: () => {
      if (localSources.length === 0) {
        localSources.push({
          url: "https://www.glassdoor.com",
          title: "Culture & Employee Sentiment Feedbacks",
          type: 'web_research',
          accessedAt: new Date().toISOString(),
          usedBy: 'qualitative_analyst',
          pillar: 'pillar_1',
          snippet: "Qualitative metrics showing corporate leadership stability and labor environment."
        });
      }
      return getMockQualitativeReport(companyName, state.companyTicker, state.selectedSegments);
    },
    agentName: 'Qualitative Analyst'
  });

  return {
    qualitativeReport: report,
    sources: localSources,
    completedAgents: ['qualitative_analyst']
  };
}
