import { getGroqModel, runAgentLlm } from './llm.js';
import { MARKET_ANALYST_PROMPT } from '../prompts/market-analyst.js';
import { webSearch } from '../tools/web-search.js';
import { searchNews } from '../tools/news-search.js';
import { getMockMarketReport } from '../utils/mock-data.js';

export async function marketAnalystNode(state) {
  console.log("[Market Analyst] Running analysis...");
  const companyName = state.companyName;
  const localSources = [];

  try {
    const searchQueries = [
      `${companyName} market share competitors competitive moat`,
      `${companyName} customers TAM market growth customer concentration`,
      `${companyName} industry trends outlook macro environment regulations`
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
        usedBy: 'market_analyst',
        pillar: 'pillars_3_4_6',
        snippet: r.content,
        publishDate: r.publishDate
      });
    });
  } catch (e) {
    console.warn("[Market Analyst] Data gathering failed:", e);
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
    systemPrompt: MARKET_ANALYST_PROMPT,
    userPrompt,
    fallbackGenerator: () => {
      if (localSources.length === 0) {
        localSources.push({
          url: "https://www.statista.com/statistics/market-share",
          title: "Global Industry Market Share Analysis",
          type: 'web_research',
          accessedAt: new Date().toISOString(),
          usedBy: 'market_analyst',
          pillar: 'pillar_3',
          snippet: "Simulated market metrics showing key player positioning and TAM."
        });
      }
      return getMockMarketReport(companyName, state.companyTicker, state.selectedSegments);
    },
    agentName: 'Market Analyst'
  });

  return {
    marketReport: report,
    sources: localSources,
    completedAgents: ['market_analyst']
  };
}
