const rawFmpKey = process.env.FMP_API_KEY || '';
const FMP_API_KEY = rawFmpKey.replace(/^["']|["']$/g, '').trim();
const BASE_URL = 'https://financialmodelingprep.com/api/v3';

// Helper to fetch FMP data
async function fmpFetch(endpoint, params = {}) {
  if (!FMP_API_KEY || FMP_API_KEY === 'your_financial_modeling_prep_api_key') {
    console.warn(`[FMP] API key not configured. Using fallback for ${endpoint}`);
    return null;
  }

  const queryParams = new URLSearchParams({
    apikey: FMP_API_KEY,
    ...params
  });

  const url = `${BASE_URL}/${endpoint}?${queryParams.toString()}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.warn(`[FMP] Request failed for ${endpoint}: ${response.status} ${response.statusText}`);
      return null;
    }
    return await response.json();
  } catch (error) {
    console.error(`[FMP] Error fetching ${endpoint}:`, error);
    return null;
  }
}

// Check if FMP key exists
export function isFmpConfigured() {
  return !!FMP_API_KEY && FMP_API_KEY !== 'your_financial_modeling_prep_api_key';
}

// 1. Company profile
export async function getCompanyProfile(ticker) {
  const data = await fmpFetch(`profile/${ticker}`);
  if (data && data.length > 0) {
    return data[0];
  }
  return getMockProfile(ticker);
}

// 2. Income statement (defaults to 3 years)
export async function getIncomeStatement(ticker) {
  const data = await fmpFetch(`income-statement/${ticker}`, { limit: 3 });
  if (data && data.length > 0) {
    return data;
  }
  return getMockIncomeStatement(ticker);
}

// 3. Balance sheet
export async function getBalanceSheet(ticker) {
  const data = await fmpFetch(`balance-sheet-statement/${ticker}`, { limit: 3 });
  if (data && data.length > 0) {
    return data;
  }
  return getMockBalanceSheet(ticker);
}

// 4. Cash flow statement
export async function getCashFlow(ticker) {
  const data = await fmpFetch(`cash-flow-statement/${ticker}`, { limit: 3 });
  if (data && data.length > 0) {
    return data;
  }
  return getMockCashFlow(ticker);
}

// 5. Key metrics (P/E, Debt/Equity, ROE, etc.)
export async function getKeyMetrics(ticker) {
  const data = await fmpFetch(`key-metrics/${ticker}`, { limit: 3 });
  if (data && data.length > 0) {
    return data;
  }
  return getMockKeyMetrics(ticker);
}

// 6. Stock quote (current price, 52-week range)
export async function getStockPrice(ticker) {
  const data = await fmpFetch(`quote/${ticker}`);
  if (data && data.length > 0) {
    return data[0];
  }
  return getMockQuote(ticker);
}

// 7. Search company
export async function searchCompany(query) {
  const data = await fmpFetch('search', { query, limit: 5 });
  if (data && data.length > 0) {
    return data.map(item => ({
      name: item.name,
      ticker: item.symbol,
      exchange: item.exchangeShortName,
      exchangeFullName: item.stockExchange,
      currency: item.currency || 'USD',
      isPublic: true
    }));
  }
  
  // Custom fallback mock search for common tickers if API key is missing
  return searchMockCompanies(query);
}

// ==========================================
// MOCK DATA FALLBACKS FOR DEMO/DEVELOPMENT
// ==========================================

function getMockProfile(ticker) {
  const t = ticker.toUpperCase();
  const mockProfiles = {
    AAPL: {
      symbol: 'AAPL',
      price: 185.20,
      beta: 1.2,
      volAvg: 55000000,
      mktCap: 2900000000000,
      lastDiv: 0.96,
      range: '165.67-199.62',
      changes: 1.5,
      companyName: 'Apple Inc.',
      currency: 'USD',
      exchange: 'NASDAQ',
      exchangeShortName: 'NASDAQ',
      industry: 'Consumer Electronics',
      website: 'https://www.apple.com',
      description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.',
      ceo: 'Tim Cook',
      sector: 'Technology',
      fullTimeEmployees: '164000',
      image: 'https://financialmodelingprep.com/image-holder/AAPL.png'
    },
    RELIANCE: {
      symbol: 'RELIANCE',
      price: 2950.00,
      beta: 0.85,
      volAvg: 6000000,
      mktCap: 20000000000000, // INR
      lastDiv: 9.0,
      range: '2220.00-3100.00',
      changes: -12.5,
      companyName: 'Reliance Industries Ltd',
      currency: 'INR',
      exchange: 'NSE',
      exchangeShortName: 'NSE',
      industry: 'Conglomerate',
      website: 'https://www.ril.com',
      description: 'Reliance Industries Limited is an Indian multinational conglomerate company, headquartered in Mumbai. It includes businesses across energy, petrochemicals, natural gas, retail, telecommunications, mass media, and textiles.',
      ceo: 'Mukesh Ambani',
      sector: 'Energy & Petrochemicals, Retail, Telecom',
      fullTimeEmployees: '389000',
      image: 'https://financialmodelingprep.com/image-holder/RELIANCE.png'
    },
    TSLA: {
      symbol: 'TSLA',
      price: 175.50,
      beta: 2.1,
      volAvg: 85000000,
      mktCap: 55000000000,
      lastDiv: 0,
      range: '138.80-299.29',
      changes: -3.2,
      companyName: 'Tesla, Inc.',
      currency: 'USD',
      exchange: 'NASDAQ',
      exchangeShortName: 'NASDAQ',
      industry: 'Auto Manufacturers',
      website: 'https://www.tesla.com',
      description: 'Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles, and energy generation and storage systems in the United States, China, and internationally.',
      ceo: 'Elon Musk',
      sector: 'Consumer Cyclical',
      fullTimeEmployees: '140000',
      image: 'https://financialmodelingprep.com/image-holder/TSLA.png'
    }
  };

  return mockProfiles[t] || {
    symbol: t,
    price: 100.0,
    beta: 1.0,
    volAvg: 1000000,
    mktCap: 10000000000,
    lastDiv: 1.0,
    range: '80.0-120.0',
    changes: 0.0,
    companyName: `${t} Corporation`,
    currency: 'USD',
    exchange: 'NASDAQ',
    exchangeShortName: 'NASDAQ',
    industry: 'Diversified Services',
    website: `https://www.${t.toLowerCase()}.com`,
    description: `Mock data profile for ${t}. This company is simulated because no active FMP API key was found or the ticker isn't cached.`,
    ceo: 'John Doe',
    sector: 'Technology',
    fullTimeEmployees: '5000',
    image: ''
  };
}

function getMockIncomeStatement(ticker) {
  const t = ticker.toUpperCase();
  const isReliance = t === 'RELIANCE';
  
  // Apple/TSLA vs Reliance scale
  const scale = isReliance ? 1000000 : 1000; // Rs vs $
  
  return [
    {
      date: '2025-12-31',
      calendarYear: '2025',
      revenue: 385000 * scale,
      costOfRevenue: 210000 * scale,
      grossProfit: 175000 * scale,
      operatingIncome: 110000 * scale,
      netIncome: 95000 * scale,
      eps: isReliance ? 140 : 5.89,
      operatingIncomeRatio: 0.285,
      netIncomeRatio: 0.246
    },
    {
      date: '2024-12-31',
      calendarYear: '2024',
      revenue: 362000 * scale,
      costOfRevenue: 200000 * scale,
      grossProfit: 162000 * scale,
      operatingIncome: 102000 * scale,
      netIncome: 88000 * scale,
      eps: isReliance ? 130 : 5.41,
      operatingIncomeRatio: 0.281,
      netIncomeRatio: 0.243
    },
    {
      date: '2023-12-31',
      calendarYear: '2023',
      revenue: 345000 * scale,
      costOfRevenue: 195000 * scale,
      grossProfit: 150000 * scale,
      operatingIncome: 95000 * scale,
      netIncome: 80000 * scale,
      eps: isReliance ? 118 : 4.98,
      operatingIncomeRatio: 0.275,
      netIncomeRatio: 0.231
    }
  ];
}

function getMockBalanceSheet(ticker) {
  const t = ticker.toUpperCase();
  const isReliance = t === 'RELIANCE';
  const scale = isReliance ? 1000000 : 1000;
  
  return [
    {
      date: '2025-12-31',
      calendarYear: '2025',
      totalAssets: 350000 * scale,
      totalLiabilities: 210000 * scale,
      totalStockholdersEquity: 140000 * scale,
      totalDebt: 95000 * scale,
      cashAndCashEquivalents: 45000 * scale,
      shortTermInvestments: 30000 * scale,
      netDebt: 20000 * scale
    },
    {
      date: '2024-12-31',
      calendarYear: '2024',
      totalAssets: 330000 * scale,
      totalLiabilities: 200000 * scale,
      totalStockholdersEquity: 130000 * scale,
      totalDebt: 98000 * scale,
      cashAndCashEquivalents: 42000 * scale,
      shortTermInvestments: 25000 * scale,
      netDebt: 31000 * scale
    },
    {
      date: '2023-12-31',
      calendarYear: '2023',
      totalAssets: 310000 * scale,
      totalLiabilities: 195000 * scale,
      totalStockholdersEquity: 115000 * scale,
      totalDebt: 102000 * scale,
      cashAndCashEquivalents: 38000 * scale,
      shortTermInvestments: 20000 * scale,
      netDebt: 44000 * scale
    }
  ];
}

function getMockCashFlow(ticker) {
  const t = ticker.toUpperCase();
  const isReliance = t === 'RELIANCE';
  const scale = isReliance ? 1000000 : 1000;
  
  return [
    {
      date: '2025-12-31',
      calendarYear: '2025',
      operatingCashFlow: 115000 * scale,
      capitalExpenditure: -25000 * scale,
      freeCashFlow: 90000 * scale,
      netChangeInCash: 7000 * scale
    },
    {
      date: '2024-12-31',
      calendarYear: '2024',
      operatingCashFlow: 105000 * scale,
      capitalExpenditure: -28000 * scale,
      freeCashFlow: 77000 * scale,
      netChangeInCash: 4000 * scale
    },
    {
      date: '2023-12-31',
      calendarYear: '2023',
      operatingCashFlow: 98000 * scale,
      capitalExpenditure: -30000 * scale,
      freeCashFlow: 68000 * scale,
      netChangeInCash: 3000 * scale
    }
  ];
}

function getMockKeyMetrics(ticker) {
  const t = ticker.toUpperCase();
  
  if (t === 'RELIANCE') {
    return [
      {
        date: '2025-12-31',
        peRatio: 21.0,
        debtToEquity: 0.68,
        returnOnEquity: 0.125,
        currentRatio: 1.15,
        freeCashFlowPerShare: 13.5
      },
      {
        date: '2024-12-31',
        peRatio: 22.5,
        debtToEquity: 0.75,
        returnOnEquity: 0.118,
        currentRatio: 1.08,
        freeCashFlowPerShare: 11.8
      }
    ];
  }

  const isTsla = t === 'TSLA';
  return [
    {
      date: '2025-12-31',
      peRatio: isTsla ? 55.4 : 31.4,
      debtToEquity: isTsla ? 0.08 : 0.45,
      returnOnEquity: isTsla ? 0.142 : 1.54, // Apple has massive ROE due to share buybacks
      currentRatio: isTsla ? 1.65 : 0.98,
      freeCashFlowPerShare: isTsla ? 2.50 : 5.80
    },
    {
      date: '2024-12-31',
      peRatio: isTsla ? 68.2 : 28.5,
      debtToEquity: isTsla ? 0.10 : 0.52,
      returnOnEquity: isTsla ? 0.155 : 1.48,
      currentRatio: isTsla ? 1.78 : 1.05,
      freeCashFlowPerShare: isTsla ? 2.10 : 5.20
    }
  ];
}

function getMockQuote(ticker) {
  const p = getMockProfile(ticker);
  return {
    symbol: p.symbol,
    name: p.companyName,
    price: p.price,
    changesPercentage: p.changes,
    change: (p.price * (p.changes / 100)),
    dayLow: p.price * 0.98,
    dayHigh: p.price * 1.02,
    yearLow: parseFloat(p.range.split('-')[0]),
    yearHigh: parseFloat(p.range.split('-')[1]),
    marketCap: p.mktCap,
    volume: p.volAvg,
    exchange: p.exchangeShortName
  };
}

function searchMockCompanies(query) {
  const companies = [
    { name: 'Apple Inc.', ticker: 'AAPL', exchange: 'NASDAQ', exchangeFullName: 'NASDAQ Global Select', currency: 'USD', isPublic: true },
    { name: 'Reliance Industries Ltd', ticker: 'RELIANCE', exchange: 'NSE', exchangeFullName: 'National Stock Exchange of India', currency: 'INR', isPublic: true },
    { name: 'Tesla, Inc.', ticker: 'TSLA', exchange: 'NASDAQ', exchangeFullName: 'NASDAQ Global Select', currency: 'USD', isPublic: true },
    { name: 'Tata Consultancy Services', ticker: 'TCS', exchange: 'NSE', exchangeFullName: 'National Stock Exchange of India', currency: 'INR', isPublic: true },
    { name: 'HDFC Bank Limited', ticker: 'HDFCBANK', exchange: 'NSE', exchangeFullName: 'National Stock Exchange of India', currency: 'INR', isPublic: true }
  ];

  const q = query.toLowerCase();
  return companies.filter(c => 
    c.name.toLowerCase().includes(q) || 
    c.ticker.toLowerCase().includes(q)
  );
}
