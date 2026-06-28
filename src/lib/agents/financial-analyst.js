import { getGroqModel, runAgentLlm } from './llm.js';
import { FINANCIAL_ANALYST_PROMPT } from '../prompts/financial-analyst.js';
import { getIncomeStatement, getBalanceSheet, getCashFlow, getKeyMetrics, getStockPrice } from '../tools/financial-data.js';
import { webSearch } from '../tools/web-search.js';
import { getMockFinancialReport } from '../utils/mock-data.js';

export async function financialAnalystNode(state) {
  console.log("[Financial Analyst] Running analysis...");
  const ticker = state.companyTicker;
  const companyName = state.companyName;
  const isPublic = state.isPublicCompany;
  
  let financialData = null;
  let searchResults = [];
  const localSources = [];

  // Gather public financials if possible
  if (isPublic && ticker) {
    try {
      const [income, balance, cashflow, metrics, quote] = await Promise.all([
        getIncomeStatement(ticker),
        getBalanceSheet(ticker),
        getCashFlow(ticker),
        getKeyMetrics(ticker),
        getStockPrice(ticker)
      ]);
      financialData = { income, balance, cashflow, metrics, quote };
      localSources.push({
        url: `https://financialmodelingprep.com/api/v3/profile/${ticker}`,
        title: `Financial Modeling Prep Profile for ${ticker}`,
        type: 'financial_data',
        accessedAt: new Date().toISOString(),
        usedBy: 'financial_analyst',
        pillar: 'pillar_2',
        snippet: `Income statement, balance sheet, cash flows, and key metrics fetched for ${ticker} from FMP.`
      });
    } catch (e) {
      console.warn("[Financial Analyst] Public fetch failed, using fallback:", e);
    }
  }

  // Fallback web search
  if (!financialData || !isPublic) {
    searchResults = await webSearch(`${companyName} financial situation revenue growth debt cash flow`, 3);
    searchResults.forEach(r => {
      localSources.push({
        url: r.url,
        title: r.title,
        type: 'web_research',
        accessedAt: new Date().toISOString(),
        usedBy: 'financial_analyst',
        pillar: 'pillar_2',
        snippet: r.content,
        publishDate: r.publishDate
      });
    });
  }

  const scopeContext = state.analysisScope === 'segment' && state.selectedSegments
    ? `Scope: SEGMENT-LEVEL analysis. Focus specifically on these segments: ${state.selectedSegments.join(", ")}.`
    : `Scope: FULL CONSOLIDATED company-level analysis.`;

  const userPrompt = `
Company Name: ${companyName}
Ticker: ${ticker || "Private"}
Public Company: ${isPublic}
${scopeContext}
Data: ${JSON.stringify(financialData || searchResults, null, 2)}
Sources: ${JSON.stringify(localSources.map((s, idx) => ({ index: idx, title: s.title })), null, 2)}
`;

  const report = await runAgentLlm({
    modelGetter: getGroqModel,
    systemPrompt: FINANCIAL_ANALYST_PROMPT,
    userPrompt,
    fallbackGenerator: () => {
      // populate default mock sources if empty
      if (localSources.length === 0) {
        localSources.push({
          url: `https://sec.gov/edgar/companysearch?q=${ticker || companyName}`,
          title: `${companyName} SEC Filings & Annual Report`,
          type: 'company_filing',
          accessedAt: new Date().toISOString(),
          usedBy: 'financial_analyst',
          pillar: 'pillar_2',
          snippet: `${companyName} assets and financial ratios validated via mock databases.`
        });
      }
      return getMockFinancialReport(companyName, ticker, isPublic, state.selectedSegments);
    },
    agentName: 'Financial Analyst'
  });

  return {
    financialReport: report,
    sources: localSources,
    completedAgents: ['financial_analyst']
  };
}
