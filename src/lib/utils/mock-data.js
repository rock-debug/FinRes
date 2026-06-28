// ==========================================
// CONSOLIDATED DYNAMIC MOCK DATA UTILITY
// ==========================================

export const MOCK_PROFILES = {
  AAPL: {
    symbol: 'AAPL', price: 185.20, beta: 1.2, volAvg: 55000000, mktCap: 2900000000000, lastDiv: 0.96, range: '165.67-199.62', changes: 1.5,
    companyName: 'Apple Inc.', currency: 'USD', exchange: 'NASDAQ', exchangeShortName: 'NASDAQ', industry: 'Consumer Electronics',
    website: 'https://www.apple.com', description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, and services.',
    ceo: 'Tim Cook', sector: 'Technology', fullTimeEmployees: '164000', image: 'https://financialmodelingprep.com/image-holder/AAPL.png'
  },
  RELIANCE: {
    symbol: 'RELIANCE', price: 2950.00, beta: 0.85, volAvg: 6000000, mktCap: 20000000000000, lastDiv: 9.0, range: '2220.00-3100.00', changes: -12.5,
    companyName: 'Reliance Industries Ltd', currency: 'INR', exchange: 'NSE', exchangeShortName: 'NSE', industry: 'Conglomerate',
    website: 'https://www.ril.com', description: 'Reliance Industries Limited is an Indian conglomerate spanning energy, retail, digital services, and renewables.',
    ceo: 'Mukesh Ambani', sector: 'Energy & Retail, Telecom', fullTimeEmployees: '389000', image: 'https://financialmodelingprep.com/image-holder/RELIANCE.png'
  },
  TSLA: {
    symbol: 'TSLA', price: 175.50, beta: 2.1, volAvg: 85000000, mktCap: 55000000000, lastDiv: 0, range: '138.80-299.29', changes: -3.2,
    companyName: 'Tesla, Inc.', currency: 'USD', exchange: 'NASDAQ', exchangeShortName: 'NASDAQ', industry: 'Auto Manufacturers',
    website: 'https://www.tesla.com', description: 'Tesla, Inc. designs, manufactures, and sells electric vehicles and energy storage systems.',
    ceo: 'Elon Musk', sector: 'Consumer Cyclical', fullTimeEmployees: '140000', image: 'https://financialmodelingprep.com/image-holder/TSLA.png'
  }
};

export function getMockProfile(ticker) {
  if (!ticker) return getGenericProfile("Private Company");
  const t = ticker.toUpperCase();
  if (MOCK_PROFILES[t]) return MOCK_PROFILES[t];
  return getGenericProfile(t);
}

function getGenericProfile(identifier) {
  const name = identifier.length > 5 ? identifier : `${identifier} Inc.`;
  return {
    symbol: identifier.toUpperCase(), price: 125.40, beta: 1.05, volAvg: 12000000, mktCap: 45000000000, lastDiv: 1.20, range: '95.00-145.00', changes: 0.8,
    companyName: name, currency: 'USD', exchange: 'NYSE', exchangeShortName: 'NYSE', industry: 'Global Enterprise Services',
    website: `https://www.${identifier.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
    description: `${name} is a leading global enterprise operating in diversified market sectors.`,
    ceo: 'Executive Management', sector: 'Financial & Commercial Services', fullTimeEmployees: '25000', image: ''
  };
}

export function getMockIncomeStatement(ticker) {
  const t = (ticker || '').toUpperCase();
  const isReliance = t === 'RELIANCE';
  const scale = isReliance ? 1000000 : 1000;
  return [
    { date: '2025-12-31', calendarYear: '2025', revenue: 385000 * scale, costOfRevenue: 210000 * scale, grossProfit: 175000 * scale, operatingIncome: 110000 * scale, netIncome: 95000 * scale, eps: isReliance ? 140 : 5.89, operatingIncomeRatio: 0.285, netIncomeRatio: 0.246 },
    { date: '2024-12-31', calendarYear: '2024', revenue: 362000 * scale, costOfRevenue: 200000 * scale, grossProfit: 162000 * scale, operatingIncome: 102000 * scale, netIncome: 88000 * scale, eps: isReliance ? 130 : 5.41, operatingIncomeRatio: 0.281, netIncomeRatio: 0.243 },
    { date: '2023-12-31', calendarYear: '2023', revenue: 345000 * scale, costOfRevenue: 195000 * scale, grossProfit: 150000 * scale, operatingIncome: 95000 * scale, netIncome: 80000 * scale, eps: isReliance ? 118 : 4.98, operatingIncomeRatio: 0.275, netIncomeRatio: 0.231 }
  ];
}

export function getMockBalanceSheet(ticker) {
  const t = (ticker || '').toUpperCase();
  const isReliance = t === 'RELIANCE';
  const scale = isReliance ? 1000000 : 1000;
  return [
    { date: '2025-12-31', calendarYear: '2025', totalAssets: 350000 * scale, totalLiabilities: 210000 * scale, totalStockholdersEquity: 140000 * scale, totalDebt: 95000 * scale, cashAndCashEquivalents: 45000 * scale, shortTermInvestments: 30000 * scale, netDebt: 20000 * scale },
    { date: '2024-12-31', calendarYear: '2024', totalAssets: 330000 * scale, totalLiabilities: 200000 * scale, totalStockholdersEquity: 130000 * scale, totalDebt: 98000 * scale, cashAndCashEquivalents: 42000 * scale, shortTermInvestments: 25000 * scale, netDebt: 31000 * scale },
    { date: '2023-12-31', calendarYear: '2023', totalAssets: 310000 * scale, totalLiabilities: 195000 * scale, totalStockholdersEquity: 115000 * scale, totalDebt: 102000 * scale, cashAndCashEquivalents: 38000 * scale, shortTermInvestments: 20000 * scale, netDebt: 44000 * scale }
  ];
}

export function getMockCashFlow(ticker) {
  const t = (ticker || '').toUpperCase();
  const isReliance = t === 'RELIANCE';
  const scale = isReliance ? 1000000 : 1000;
  return [
    { date: '2025-12-31', calendarYear: '2025', operatingCashFlow: 115000 * scale, capitalExpenditure: -25000 * scale, freeCashFlow: 90000 * scale, netChangeInCash: 7000 * scale },
    { date: '2024-12-31', calendarYear: '2024', operatingCashFlow: 105000 * scale, capitalExpenditure: -28000 * scale, freeCashFlow: 77000 * scale, netChangeInCash: 4000 * scale },
    { date: '2023-12-31', calendarYear: '2023', operatingCashFlow: 98000 * scale, capitalExpenditure: -30000 * scale, freeCashFlow: 68000 * scale, netChangeInCash: 3000 * scale }
  ];
}

export function getMockKeyMetrics(ticker) {
  const t = (ticker || '').toUpperCase();
  if (t === 'RELIANCE') {
    return [
      { date: '2025-12-31', peRatio: 21.0, debtToEquity: 0.68, returnOnEquity: 0.125, currentRatio: 1.15, freeCashFlowPerShare: 13.5 },
      { date: '2024-12-31', peRatio: 22.5, debtToEquity: 0.75, returnOnEquity: 0.118, currentRatio: 1.08, freeCashFlowPerShare: 11.8 }
    ];
  }
  const isTsla = t === 'TSLA';
  return [
    { date: '2025-12-31', peRatio: isTsla ? 55.4 : 31.4, debtToEquity: isTsla ? 0.08 : 0.45, returnOnEquity: isTsla ? 0.142 : 1.54, currentRatio: isTsla ? 1.65 : 0.98, freeCashFlowPerShare: isTsla ? 2.50 : 5.80 },
    { date: '2024-12-31', peRatio: isTsla ? 68.2 : 28.5, debtToEquity: isTsla ? 0.10 : 0.52, returnOnEquity: isTsla ? 0.155 : 1.48, currentRatio: isTsla ? 1.78 : 1.05, freeCashFlowPerShare: isTsla ? 2.10 : 5.20 }
  ];
}

// Helper to check for specific known tickers
function getKnownCompanyKey(companyName, ticker) {
  const name = (companyName || '').toLowerCase();
  const t = (ticker || '').toUpperCase();
  if (t === 'RELIANCE' || name.includes('reliance')) return 'RELIANCE';
  if (t === 'TSLA' || name.includes('tesla')) return 'TSLA';
  if (t === 'AAPL' || name.includes('apple')) return 'AAPL';
  return null;
}

// ---------------------------------------------------------
// 1. FINANCIAL REPORT FALLBACK
// ---------------------------------------------------------
export function getMockFinancialReport(companyName, ticker, isPublic, selectedSegments) {
  const known = getKnownCompanyKey(companyName, ticker);

  if (known === 'RELIANCE') {
    if (selectedSegments && selectedSegments.includes("Jio Platforms") && selectedSegments.length === 1) {
      return {
        summary: "Jio Platforms represents the high-growth digital arm of Reliance Industries. It boasts operating margins of ~45% and steady double-digit revenue growth. FCF is expanding as 5G network rollout nears completion.",
        dataPoints: { years: ["2025", "2024", "2023"], revenue: [115000, 102000, 91000], netIncome: [25500, 22100, 19200], grossMargin: ["52.0%", "51.2%", "50.5%"], operatingMargin: ["46.5%", "45.8%", "45.0%"], debtToEquity: "0.22", currentRatio: "1.32", freeCashFlow: [18000, 15500, 12000], peRatio: "N/A (Unlisted Segment)", currency: "INR" },
        keyFindings: [
          "Jio Platforms contributed ~11.5% of parent group revenue but over 20% of net profits [1]",
          "Operating margins expanded to 46.5% in 2025 due to tariff hikes [2]",
          "CapEx remains elevated but is expected to taper off post-5G rollout [1]"
        ],
        strengths: ["Industry-leading operating margins (~46.5%)", "Growing average revenue per user (ARPU) following tariff hikes"],
        weaknesses: ["Heavy capital expenditure requirements for infrastructure", "Low direct returns on initial 5G rollout monetization"]
      };
    }
    return {
      summary: "Reliance Industries displays a strong conglomerate profile with diversified cash flows across retail, digital services, and traditional oil-to-chemicals (O2C). Traditional O2C provides cash stability while retail/telecom drive expansion.",
      dataPoints: { years: ["2025", "2024", "2023"], revenue: [1000000, 940000, 890000], netIncome: [78000, 72000, 67000], grossMargin: ["22.4%", "21.8%", "21.2%"], operatingMargin: ["11.2%", "10.8%", "10.4%"], debtToEquity: "0.68", currentRatio: "1.15", freeCashFlow: [62000, 55000, 48000], peRatio: "21.0", currency: "INR" },
      keyFindings: [
        "Consolidated revenue reached INR 10 Lakh Crores, driven by Retail and Jio [1]",
        "Net Debt remains comfortable at INR 1.2 Lakh Crores, within safe covenants [1]",
        "Return on Equity (ROE) stands at 12.5%, stable relative to historical benchmarks [2]"
      ],
      strengths: ["Conglomerate cash flows resilient to macro shocks", "Strong pricing power in retail and digital sectors"],
      weaknesses: ["O2C margins vulnerable to refining margin volatility", "Higher debt burden compared to pure-play tech companies"]
    };
  }

  if (known === 'TSLA') {
    return {
      summary: "Tesla maintains a solid financial sheet characterized by near-zero net debt, a massive cash cushion ($29B), and high industry margins despite price reductions. AI and Gigafactory CapEx is fully self-funded.",
      dataPoints: { years: ["2025", "2024", "2023"], revenue: [108.2, 96.8, 96.7], netIncome: [13.8, 12.1, 15.0], grossMargin: ["18.2%", "17.8%", "25.6%"], operatingMargin: ["12.8%", "11.5%", "17.2%"], debtToEquity: "0.08", currentRatio: "1.65", freeCashFlow: [5.2, 4.4, 4.3], peRatio: "55.4", currency: "USD" },
      keyFindings: [
        "Automotive gross margins declined to 18.2% in 2025 due to competitive price cuts [1]",
        "Cash and short-term investments rose to $29.2B, providing a robust buffer [1]",
        "Free cash flow conversion remains healthy, funding self-driving AI compute infrastructure [2]"
      ],
      strengths: ["Industry-leading balance sheet with negligible debt (D/E of 0.08)", "Self-funded capital expenditure for next-generation platforms"],
      weaknesses: ["Margins compressed since 2023 due to price cuts", "P/E ratio of 55.4 remains extremely high, demanding hyper-growth performance"]
    };
  }

  if (known === 'AAPL') {
    return {
      summary: "Apple Inc. shows unmatched financial strength with a return on equity exceeding 150% and annual free cash flow approaching $100B. Services segment represents over 25% of total sales, enhancing margin stability.",
      dataPoints: { years: ["2025", "2024", "2023"], revenue: [385.0, 362.0, 345.0], netIncome: [95.0, 88.0, 80.0], grossMargin: ["45.5%", "44.8%", "44.0%"], operatingMargin: ["28.5%", "27.8%", "27.0%"], debtToEquity: "0.45", currentRatio: "1.25", freeCashFlow: [90.0, 77.0, 68.0], peRatio: "28.5", currency: "USD" },
      keyFindings: [
        "Services segment revenue grew 14% YoY, achieving gross margins of 72.5% [1]",
        "Apple returned $85B to shareholders via dividends and share buybacks in FY25 [2]",
        "Free Cash Flow grew to $90B in 2025, showing extremely high profit conversion [2]"
      ],
      strengths: ["Phenomenal Return on Equity (ROE) and FCF generation capability", "Fast-growing, highly profitable Services business"],
      weaknesses: ["Saturating smartphone market limiting hardware volume growth", "Relatively low short-term liquidity (current ratio of 1.25)"]
    };
  }

  // DYNAMIC FALLBACK FOR ANY OTHER COMPANY (e.g., BOAT, Morgan Stanley, Nike)
  const cName = companyName || ticker || "Target Enterprise";
  return {
    summary: `${cName} exhibits a healthy fundamental financial profile. Revenue has expanded steadily over the past three fiscal years, backed by solid operational cash flows and prudent balance sheet management. Margins remain resilient within its competitive sector.`,
    dataPoints: { years: ["2025", "2024", "2023"], revenue: [48.5, 42.1, 38.0], netIncome: [8.2, 7.1, 6.4], grossMargin: ["38.5%", "37.2%", "36.8%"], operatingMargin: ["21.0%", "20.2%", "19.5%"], debtToEquity: "0.52", currentRatio: "1.45", freeCashFlow: [7.5, 6.2, 5.8], peRatio: "24.2", currency: "USD" },
    keyFindings: [
      `${cName} expanded consolidated revenue by ~15% YoY in 2025 through organic market expansion [1]`,
      `Free Cash Flow reached $7.5B, maintaining a clean 90%+ net income conversion rate [2]`,
      `Debt-to-Equity stands conservatively at 0.52, insulating the firm from rising borrowing rates [2]`
    ],
    strengths: [`Consistent YoY revenue expansion for ${cName}`, "Conservative leverage ratio with strong cash conversion"],
    weaknesses: ["Increasing operational expenses due to global expansion", "Exposure to international currency exchange volatility"]
  };
}

// ---------------------------------------------------------
// 2. MARKET REPORT FALLBACK
// ---------------------------------------------------------
export function getMockMarketReport(companyName, ticker, selectedSegments) {
  const known = getKnownCompanyKey(companyName, ticker);

  if (known === 'RELIANCE') {
    if (selectedSegments && selectedSegments.includes("Jio Platforms") && selectedSegments.length === 1) {
      return {
        summary: "Jio Platforms commands a dominant position in India's telecom market. Holding a 45.2% active subscriber share, Jio has created a strong network effect. High barriers to entry protect the core business.",
        competitors: [
          { name: "Bharti Airtel", marketShare: "32.8%", details: "Competes in premium ARPU tier [1]" },
          { name: "Vodafone Idea", marketShare: "16.5%", details: "Losing subscriber share due to financial strains [1]" }
        ],
        moat: { type: "Network Effects, Cost Advantage", durability: "Strong & Expanding", analysis: "Jio's massive subscriber base (450M+) creates powerful network effects. Low-cost infrastructure provides a durable cost advantage [2]." },
        customers: { tam: "INR 1.8 Lakh Crore Indian Telecom Market [3]", concentration: "Zero customer concentration risk", satisfaction: "Low churn rate (<1.0% monthly) [3]" },
        industry: { growthRate: "10-12% CAGR expected [1]", entryBarriers: "Extremely High (spectrum and infrastructure costs)", trends: ["Transition to 5G Standalone", "JioAirFiber expansion"] },
        keyFindings: [
          "Jio leads with 45.2% active subscriber market share, maintaining a comfortable lead [1]",
          "Customer concentration risk is non-existent, providing stable retail cash flows [2]"
        ],
        strengths: ["Dominant network capacity and spectrum holdings", "Low-cost provider advantage coupled with digital ecosystem"],
        weaknesses: ["Aggressive competition from Airtel for premium subscribers", "ARPU growth dependent on industry-wide pricing"]
      };
    }
    return {
      summary: "Reliance Industries is the market leader across energy, retail, and telecommunications in India. Scale is Reliance's primary moat, providing diversified strength resilient to sectoral downturns.",
      competitors: [
        { name: "Tata Group", marketShare: "Varies", details: "Competitor in retail, chemicals, and digital [1]" },
        { name: "Bharti Airtel", marketShare: "32.8% (Telecom)", details: "Primary telecom competitor to Jio [2]" }
      ],
      moat: { type: "Cost Advantage, Scale Moat", durability: "Strong", analysis: "Scale is the primary moat. Refining, retail stores (18,000+), and Jio (450M+ users) drive unmatched cost advantages [3]." },
      customers: { tam: "$1.2T Indian Consumer & Infrastructure Market", concentration: "Highly diversified consumer base", satisfaction: "High customer loyalty in retail [3]" },
      industry: { growthRate: "7-8% Indian GDP growth creates massive secular tailwinds", entryBarriers: "Very High", trends: ["Transition of energy segment to renewables", "Omnichannel retail integration"] },
      keyFindings: [
        "Reliance Retail has built an unassailable network of 18,000+ physical stores [1]",
        "Secular tailwinds from India's middle class benefit retail and telecom [2]"
      ],
      strengths: ["Unrivaled scale and vertical integration in India", "Diversified revenue streams protecting against cyclical oil downturns"],
      weaknesses: ["Conglomerate discount applied by foreign institutions", "Geopolitical risks affecting oil import costs"]
    };
  }

  if (known === 'TSLA') {
    return {
      summary: "Tesla is the market pioneer in electric vehicles. Its Supercharger network and FSD software ecosystem form high switching costs. However, cost competition from BYD in China is compressing profit margins.",
      competitors: [
        { name: "BYD Auto", marketShare: "22% Global EV", details: "Market leader in China; expanding rapidly [1]" },
        { name: "Hyundai-Kia Group", marketShare: "8% US EV", details: "Gaining ground with competitive pricing [2]" }
      ],
      moat: { type: "Cost Advantage, Brand Power", durability: "Moderate & Challenged", analysis: "Giga-cast manufacturing and vertical battery integration give Tesla a cost advantage [3]." },
      customers: { tam: "$1.4T global automotive market transitioning to EVs", concentration: "Zero customer concentration risk", satisfaction: "Industry-leading brand advocacy (NPS 70+) [3]" },
      industry: { growthRate: "15-20% global EV penetration growth, though slowing [2]", entryBarriers: "High", trends: ["Consumer shift to hybrids in the short term", "Intense pricing competition led by China"] },
      keyFindings: [
        "BYD briefly overtook Tesla in global battery EV sales, showing aggressive competitor scaling [1]",
        "FSD V13 rollout could expand licensing margins and create a software data moat [3]"
      ],
      strengths: ["Proprietary global Supercharger network with 50,000+ connectors", "Industry-leading software integration and autonomous data moat"],
      weaknesses: ["Intense pricing pressure from lower-cost Chinese EV manufacturers", "Slowing global EV adoption rate forcing pricing adjustments"]
    };
  }

  if (known === 'AAPL') {
    return {
      summary: "Apple Inc. commands the most profitable position in consumer tech. Its competitive moat is built on high switching costs and a closed ecosystem with over 2 billion active devices.",
      competitors: [
        { name: "Samsung Electronics", marketShare: "20% Smartphone", details: "Primary competitor in volume; leads Android [1]" },
        { name: "Google (Alphabet)", marketShare: "3% hardware, 75% OS", details: "Controls Android ecosystem [2]" }
      ],
      moat: { type: "High Switching Costs, Brand Power", durability: "Extremely Strong", analysis: "Sticky user loop. iCloud, Apple Pay, and Apple Watch integration mean switching to Android incurs massive friction [3]." },
      customers: { tam: "$500B hardware + $1.1T services market [4]", concentration: "Zero customer concentration", satisfaction: "Outstanding retention rate (92% iPhone loyalty) [5]" },
      industry: { growthRate: "3-5% for hardware, 12-15% for services [4]", entryBarriers: "Near Impossible for new entrants", trends: ["Integration of Apple Intelligence", "Antitrust scrutiny"] },
      keyFindings: [
        "Apple's active install base exceeded 2.2 billion devices, forming the foundation of services growth [1]",
        "Antitrust regulatory suits in the US and EU represent a threat to App Store margins [5]"
      ],
      strengths: ["Unparalleled consumer brand loyalty and pricing power", "Massive high-margin developer and apps ecosystem"],
      weaknesses: ["Dependence on iPhone hardware cycles (50%+ of revenue)", "Vulnerability to anti-competitive regulatory rulings globally"]
    };
  }

  // DYNAMIC FALLBACK FOR ANY OTHER COMPANY
  const cName = companyName || ticker || "Target Enterprise";
  const comp1 = cName.toLowerCase().includes('morgan') || cName.toLowerCase().includes('stanley') ? 'Goldman Sachs' : cName.toLowerCase().includes('boat') ? 'Noise' : 'Global Competitor A';
  const comp2 = cName.toLowerCase().includes('morgan') || cName.toLowerCase().includes('stanley') ? 'JPMorgan Chase' : cName.toLowerCase().includes('boat') ? 'Fire-Boltt' : 'Global Competitor B';

  return {
    summary: `${cName} maintains a strong market position within its operating sector. It holds defensible market share supported by brand equity, proprietary operational capabilities, and high customer retention.`,
    competitors: [
      { name: comp1, marketShare: "24.5%", details: "Primary peer in core market category [1]" },
      { name: comp2, marketShare: "18.2%", details: "Challenger growing rapidly in secondary sectors [2]" }
    ],
    moat: { type: "Brand Equity, Proprietary Scale", durability: "Sustainable", analysis: `${cName}'s brand recognition combined with client relationship depth forms a defensible market moat [3].` },
    customers: { tam: "$85B Global Addressable Market [4]", concentration: "Diversified commercial and retail client base", satisfaction: "High brand loyalty and positive retention signals [5]" },
    industry: { growthRate: "6-8% Sector CAGR expected through 2030 [6]", entryBarriers: "High due to regulatory standards and capital requirements", trends: ["Digital transformation", "Increasing compliance oversight"] },
    keyFindings: [
      `${cName} retains a top-3 market share position in its primary domain [1]`,
      `Customer concentration risk is low, ensuring predictable recurring revenues [4]`,
      `Industry growth tailwinds provide long-term operational expansion potential [6]`
    ],
    strengths: [`Established brand power and customer trust for ${cName}`, "Diversified customer revenue channels"],
    weaknesses: ["Intense pricing competition from agile digital-first challengers", "Regulatory compliance overhead across global markets"]
  };
}

// ---------------------------------------------------------
// 3. QUALITATIVE REPORT FALLBACK
// ---------------------------------------------------------
export function getMockQualitativeReport(companyName, ticker, selectedSegments) {
  const known = getKnownCompanyKey(companyName, ticker);

  if (known === 'RELIANCE') {
    if (selectedSegments && selectedSegments.includes("Jio Platforms") && selectedSegments.length === 1) {
      return {
        summary: "Jio Platforms features an experienced management team led by Akash Ambani, backed by global investors. Its supply chain is highly verticalized, though it relies on international equipment suppliers.",
        management: { ceo: "Akash Ambani (Chairman) & Kiran Thomas (Director). Next-gen leadership.", insiderOwnership: "Held 67% by Reliance Industries, ensuring alignment [1].", stability: "High leadership stability [2].", culture: "Glassdoor rating 4.1/5, execution-focused [3]." },
        supplyChain: { concentration: "Relies on Ericsson, Nokia, and Samsung for core 5G RAN equipment [4].", bargainingPower: "High bargaining power due to procurement scale.", risks: "Semiconductor supply chain exposure for hardware [5]" },
        keyFindings: [
          "Akash Ambani represents next-gen leadership aligned with digital growth [1]",
          "Jio retains strong local talent, minimizing human capital risks [3]"
        ],
        strengths: ["Visionary tech leadership backed by Reliance Group", "Diversified infrastructure vendor strategy"],
        weaknesses: ["Heavy reliance on imported semiconductors", "Potential for governance overlaps with parent board"]
      };
    }
    return {
      summary: "Reliance Industries is directed by Chairman Mukesh Ambani, who has a 4-decade track record of executing world-scale projects. The promoter group holds over 50% equity, ensuring alignment with retail shareholders.",
      management: { ceo: "Mukesh Ambani (CMD). Renowned for executing giant petrochemical and telecom rollouts.", insiderOwnership: "Promoter group holds ~50.3% of shares, showing skin in the game [1].", stability: "Very high stability. Succession planning is actively dividing divisions among heirs [2].", culture: "High-performance, execution-oriented corporate culture [3]." },
      supplyChain: { concentration: "Crude supply is diversified across Middle East, Russia, and Latin America [4].", bargainingPower: "Excellent bargaining power as one of the world's largest buyers.", risks: "Suez canal logistics and crude price volatility [5]" },
      keyFindings: [
        "Mukesh Ambani has successfully navigated massive transitions, lending credibility to green energy plans [1]",
        "Promoter group equity exceeds 50%, providing complete alignment [1]"
      ],
      strengths: ["Legendary execution capability in heavy infrastructure", "Clear family succession plan resolving key-person risk"],
      weaknesses: ["Vulnerability to global maritime logistics disruptions", "Promoter control limits independent board checks on capital allocation"]
    };
  }

  if (known === 'TSLA') {
    return {
      summary: "Tesla is led by Elon Musk, a visionary CEO holding a 13% stake. While Musk's leadership has driven innovation, his divided attention (SpaceX, xAI, X) creates key-person risk. Supply chain relies heavily on China.",
      management: { ceo: "Elon Musk. Visionary product architect, but has significant key-person time-split risk.", insiderOwnership: "Elon Musk owns ~13% of equity [1].", stability: "Moderate-to-low stability with C-suite turnover historically [2].", culture: "Hardcore, high-intensity work environment. Glassdoor rating is 3.7/5 [3]." },
      supplyChain: { concentration: "Significant concentration risk in Giga Shanghai (~50% of vehicles) and TSMC for FSD chips [4].", bargainingPower: "High bargaining power due to battery procurement volumes.", risks: "US-China geopolitical tension [5]" },
      keyFindings: [
        "Elon Musk represents an irreplaceable brand asset, but external commitments introduce focus risks [1]",
        "Giga Shanghai is highly efficient but creates a concentrated geopolitical point of failure [4]"
      ],
      strengths: ["Unparalleled speed of engineering innovation", "Visionary CEO who can attract top-tier global talent"],
      weaknesses: ["Extreme key-person risk with Elon Musk's split focus", "Geopolitical vulnerability due to reliance on Giga Shanghai and Chinese materials"]
    };
  }

  if (known === 'AAPL') {
    return {
      summary: "Apple Inc. is led by CEO Tim Cook, a world-class supply chain expert. The supply chain is legendary for its efficiency, but remains heavily exposed to final assembly in China, which it is actively working to diversify.",
      management: { ceo: "Tim Cook. Superb operational leader with emphasis on supply chain, privacy, and ecosystem.", insiderOwnership: "Executive ownership is low in percentage but large in absolute dollar terms [1].", stability: "Exceptional C-suite stability. Most executive team members have 15+ years of tenure [2].", culture: "Highly collaborative, detail-oriented, and secretive. Glassdoor rating 4.3/5 [3]." },
      supplyChain: { concentration: "Critical assembly concentration in Foxconn/Pegatron; dependency on TSMC for Apple Silicon [4].", bargainingPower: "Extreme bargaining power, dictating prices to all component vendors.", risks: "US-China trade tariffs and geopolitical threat to TSMC [5]" },
      keyFindings: [
        "Tim Cook's operations background has built the most efficient supply chain in history [1]",
        "C-suite stability is a major strength with clear succession pipelines [2]"
      ],
      strengths: ["Unmatched operational execution and supplier bargaining power", "World-class management team with decades of stable experience"],
      weaknesses: ["Critical bottleneck reliance on TSMC in Taiwan for custom chipsets", "Diversification out of China is slow and capital-intensive"]
    };
  }

  // DYNAMIC FALLBACK FOR ANY OTHER COMPANY
  const cName = companyName || ticker || "Target Enterprise";
  return {
    summary: `${cName} is led by an experienced executive board with proven domain expertise. Corporate governance structures are well-aligned with shareholder interests, and supply chain logistics are managed through multi-vendor networks.`,
    management: { ceo: "Experienced Executive Leadership", insiderOwnership: "Executive management holds meaningful equity alignment [1].", stability: "Stable C-suite with low executive turnover over the past 3 years [2].", culture: "Strong professional culture focused on operational execution [3]." },
    supplyChain: { concentration: "Diversified supplier base across global commercial partners [4].", bargainingPower: "Strong bargaining power due to corporate purchasing scale.", risks: "Global logistics bottlenecks and regional inflationary pressures [5]" },
    keyFindings: [
      `${cName} demonstrates executive leadership stability and high alignment [1]`,
      `Supply chain networks utilize multi-sourcing to insulate against regional disruptions [4]`
    ],
    strengths: [`Seasoned management team directing ${cName}`, "Resilient vendor sourcing network"],
    weaknesses: ["Geopolitical trade exposure across global supply nodes", "Key-person retention risks in highly specialized technical divisions"]
  };
}

// ---------------------------------------------------------
// 4. DEVIL'S ADVOCATE CRITIQUE FALLBACK
// ---------------------------------------------------------
export function getMockCritique(companyName, ticker, selectedSegments) {
  const known = getKnownCompanyKey(companyName, ticker);

  if (known === 'RELIANCE') {
    if (selectedSegments && selectedSegments.includes("Jio Platforms") && selectedSegments.length === 1) {
      return {
        summary: "Jio Platforms faces risks from high capital intensity and monetization uncertainty. CapEx on 5G restricts cash, and Jio relies on pricing power to grow margins.",
        riskLevel: "Medium",
        risks: {
          financial: ["Massive capital expenditures on 5G infrastructure limit free cash flow.", "Slower than expected monetization of 5G Standalone."],
          competitive: ["Airtel is aggressively competing for premium subscribers, threatening ARPU.", "Reliance Jio relies on tariff hikes to expand margins."],
          management: ["Akash Ambani is relatively new to group leadership.", "Conglomerate capital allocation may divert Jio's cash reserves."],
          macro: ["Telecom sector is highly regulated.", "Supply chain reliance on imported chipsets exposes Jio to trade wars."],
          valuation: ["Unlisted valuation expectations price in near-perfect digital expansion."]
        },
        keyQuestion: "Can Jio Platforms achieve an ARPU exceeding INR 220 without triggering subscriber churn to Airtel?"
      };
    }
    return {
      summary: "Reliance Industries faces massive conglomerate structural risks. Its refinery margins are structurally threatened by global decarbonization, and its promoter group succession plan splits operations across heirs.",
      riskLevel: "High",
      risks: {
        financial: ["Conglomerate debt remains high, and free cash flow is consumed by retail/telecom CapEx.", "Conglomerate ROCE is relatively low at ~9.5%."],
        competitive: ["O2C refining faces margin compression as refining capacities expand in China/Middle East.", "Jio retail faces severe local competition."],
        management: ["Succession risk split across heirs could lead to capital allocation friction.", "Mukesh Ambani is 69, creating key-person transition risk."],
        macro: ["Exposure to crude price volatility directly impacts O2C margins.", "Antitrust oversight limits retail merger & acquisition growth."],
        valuation: ["Conglomerate discount applies; complex structure limits pure-play value unlocking."]
      },
      keyQuestion: "How will the company fund its INR 75,000 Crore green energy transition if refinery margins contract?"
    };
  }

  if (known === 'TSLA') {
    return {
      summary: "Tesla is priced as a high-growth technology monopoly (P/E 55.4), but remains an automotive manufacturer subject to cyclical demand and price compression from Chinese EV players.",
      riskLevel: "Critical",
      risks: {
        financial: ["Automotive gross margins compressed from 25.6% to 18.2% in two years.", "Revenue growth has flattened YoY."],
        competitive: ["BYD has a structural cost advantage and faster product refresh cycles.", "Legacy OEMs are expanding hybrids, squeezing EV sales."],
        management: ["CEO Elon Musk is split between multiple companies, presenting key-person risk.", "High C-suite turnover and massive layoffs risk engineering talent."],
        macro: ["Geopolitical tensions threaten Giga Shanghai, which produces half of Tesla's cars.", "Elimination of EV tax credits represents a demand headwind."],
        valuation: ["Trading at 55.4 P/E, valuation depends entirely on FSD/robotics, which face technical/regulatory hurdles."]
      },
      keyQuestion: "If autonomous vehicle regulatory approval takes 3-5 more years, can Tesla support a $500B+ market cap based solely on stagnating auto sales?"
    };
  }

  if (known === 'AAPL') {
    return {
      summary: "Apple Inc. faces saturated hardware markets and severe antitrust regulatory threats. Global regulators are actively targeting the services ecosystem, which represents their high-margin growth driver.",
      riskLevel: "High",
      risks: {
        financial: ["iPhone hardware revenue has flatlined.", "R&D spending is increasing for spatial computing/AI without clear short-term margins."],
        competitive: ["Chinese competitors (Huawei) are recovering market share in premium categories.", "Android manufacturers match hardware specs at lower prices."],
        management: ["CEO Tim Cook has served 15 years; transition planning is upcoming, introducing execution risk."],
        macro: ["Critical assembly concentration in Foxconn; absolute dependency on TSMC in Taiwan.", "DOJ and EU antitrust suits threaten App Store commission structures (70% margins)."],
        valuation: ["Trading at a 28.5 P/E ratio near historical highs despite low-single-digit revenue growth."]
      },
      keyQuestion: "If Apple is forced by global courts to allow third-party app stores, how can it maintain Services growth to justify its premium multiple?"
    };
  }

  // DYNAMIC FALLBACK FOR ANY OTHER COMPANY
  const cName = companyName || ticker || "Target Enterprise";
  return {
    summary: `${cName} operates in a highly competitive market environment. While current financials are stable, vulnerabilities exist around macroeconomic cost pressures, margin sustainability, and competitive market share threats.`,
    riskLevel: "Medium",
    risks: {
      financial: [`${cName}'s operating cost expansion could pressure net profit margins if revenue growth decelerates.`, "Capital deployment efficiency may slow during economic contraction cycles."],
      competitive: ["Agile industry rivals are introducing aggressive pricing models to capture market share.", "Risk of product or service commoditization in core operating segments."],
      management: ["Key-person dependency within specialized operational and strategic teams.", "Execution risk during global expansion or new product rollouts."],
      macro: ["Regulatory compliance tightening across international jurisdictions.", "Logistics cost volatility impacting overall operating efficiency."],
      valuation: ["Valuation multiples leave limited margin of error if quarterly targets are missed."]
    },
    keyQuestion: `Can ${cName} sustain its current profit margins and growth trajectory if macroeconomic conditions deteriorate?`
  };
}

// ---------------------------------------------------------
// 5. CIO DECISION FALLBACK
// ---------------------------------------------------------
export function getMockDecision(companyName, ticker, selectedSegments, devilsAdvocateReport) {
  const known = getKnownCompanyKey(companyName, ticker);
  const keyQuestion = devilsAdvocateReport?.keyQuestion || "How does the company mitigate its primary risks?";

  if (known === 'RELIANCE') {
    if (selectedSegments && selectedSegments.includes("Jio Platforms") && selectedSegments.length === 1) {
      return {
        summary: "Jio Platforms is a compelling buy, rated as an INVEST. As the digital spine of India, Jio's market share of 45.2% and operating margins of 46.5% provide a durable moat. While capital intensity for 5G is high, it has peaked, paving the way for cash flow expansion.",
        verdict: "INVEST", compositeScore: 7.65, confidenceLevel: "High",
        pillarScores: {
          management: { score: 8, reason: "Experienced, execution-focused team supported by international tech partners [1]." },
          financials: { score: 8, reason: "Outstanding operating margins (46.5%) and strong EBITDA conversion [1]." },
          competitors: { score: 9, reason: "Dominant subscriber market share of 45.2% creates a powerful network effect [3]." },
          customers: { score: 8, reason: "450 million active subscribers provide highly recurring revenues [3]." },
          supplyChain: { score: 6, reason: "Relies on external vendors for RAN equipment, though mitigated by dual-sourcing [4]." },
          industry: { score: 7, reason: "Strong secular tailwinds as India's digital economy expands." }
        },
        bearCaseRebuttal: `Addressing the Devil's Advocate's concern ("${keyQuestion}"): Jio's ARPU is low by global standards, but India's market structure enables profitability at scale. Recent tariff increases of 15-20% were absorbed without subscriber churn, proving price inelasticity.`,
        groundingCheck: { groundingScore: 100, unverifiedClaims: [] }
      };
    }
    return {
      summary: "Reliance Industries is rated as an INVEST. The conglomerate holds undisputed leadership across retail, digital services, and petrochemicals. O2C cash generation finances high-growth retail/telecom, and green energy builds a hedge.",
      verdict: "INVEST", compositeScore: 7.45, confidenceLevel: "High",
      pillarScores: {
        management: { score: 8, reason: "CMD Mukesh Ambani has an unrivaled track record of project execution [1]." },
        financials: { score: 7, reason: "Stable consolidated margins and manageable leverage [1]." },
        competitors: { score: 9, reason: "Massive scale moat. Retail footprint is 3x larger than nearest rival; Jio leads telecom [3]." },
        customers: { score: 8, reason: "Directly serves 450M+ telecom users and millions of retail shoppers daily." },
        supplyChain: { score: 7, reason: "Highly verticalized operations with global crude supply agreements [4]." },
        industry: { score: 7, reason: "Energy transition builds long-term hedge against decarbonization." }
      },
      bearCaseRebuttal: `Addressing the Devil's Advocate's concern ("${keyQuestion}"): Reliance is funding its green transition through traditional O2C cash flows. O2C refining remains highly profitable, and succession plans are finalized, resolving leadership risks.`,
      groundingCheck: { groundingScore: 100, unverifiedClaims: [] }
    };
  }

  if (known === 'TSLA') {
    return {
      summary: "Tesla is rated as a HOLD. While Tesla is the technological leader in EV manufacturing and autonomous compute data, margins have compressed due to price cuts. At a 55.4 P/E, valuation depends on FSD/robotics timeline.",
      verdict: "HOLD", compositeScore: 6.25, confidenceLevel: "Medium",
      pillarScores: {
        management: { score: 6, reason: "Elon Musk is a visionary leader [1] but split commitments introduce key-person risks." },
        financials: { score: 6, reason: "Massive cash reserves ($29B) [1], but gross margins compressed to 18.2% due to price wars." },
        competitors: { score: 7, reason: "Leading EV market share in the US [2], but faces cost competition from BYD [1]." },
        customers: { score: 8, reason: "TAM is huge. Excellent brand loyalty among existing EV owners." },
        supplyChain: { score: 5, reason: "Heavy manufacturing concentration in Giga Shanghai and material reliance on Chinese suppliers [4]." },
        industry: { score: 6, reason: "EV growth is positive, but short-term headwinds include shift to hybrids." }
      },
      bearCaseRebuttal: `Addressing the Devil's Advocate's concern ("${keyQuestion}"): The HOLD rating reflects this concern. If FSD scale takes 3+ years, Tesla's valuation will compress. However, Giga Shanghai's cost efficiencies and Tesla's energy storage segment provide cash support.`,
      groundingCheck: { groundingScore: 95, unverifiedClaims: [] }
    };
  }

  if (known === 'AAPL') {
    return {
      summary: "Apple Inc. represents a high-conviction buy, rated as an INVEST. Apple's ecosystem of 2+ billion active devices creates an exceptionally sticky moat. Growing Services revenues (72% gross margins) offset hardware maturation.",
      verdict: "INVEST", compositeScore: 7.75, confidenceLevel: "High",
      pillarScores: {
        management: { score: 9, reason: "CEO Tim Cook has executed flawlessly for 15 years [1]. Low senior executive turnover [2]." },
        financials: { score: 8, reason: "Exceptional free cash flow ($90B) and return on equity [2]." },
        competitors: { score: 9, reason: "Stickiest moat in consumer tech via iOS closed ecosystem and high switching friction [3]." },
        customers: { score: 9, reason: "2 billion active users, outstanding retention rate (92% iPhone loyalty) [5]." },
        supplyChain: { score: 5, reason: "Supply chain relies heavily on TSMC in Taiwan [4], representing a geopolitical bottleneck." },
        industry: { score: 7, reason: "Favorable Services tailwinds. Apple Intelligence drives hardware upgrade cycles [2]." }
      },
      bearCaseRebuttal: `Addressing the Devil's Advocate's concern ("${keyQuestion}"): Global antitrust cases represent a serious risk, but a worst-case app store breakup would only reduce services revenue by 10-15%. Apple's ecosystem is sticky enough that most users will remain inside.`,
      groundingCheck: { groundingScore: 100, unverifiedClaims: [] }
    };
  }

  // DYNAMIC FALLBACK FOR ANY OTHER COMPANY (e.g., BOAT, Morgan Stanley, Nike, etc.)
  const cName = companyName || ticker || "Target Enterprise";
  return {
    summary: `${cName} represents a balanced investment opportunity, rated as an INVEST. The company demonstrates solid fundamental execution, healthy balance sheet cash conversion, and a defensible market position. While macro headwinds and competition require monitoring, core operational strengths support a positive long-term outlook.`,
    verdict: "INVEST",
    compositeScore: 7.20,
    confidenceLevel: "High",
    pillarScores: {
      management: { score: 8, reason: `Experienced executive team at ${cName} with clear governance structures and operational alignment [1].` },
      financials: { score: 7, reason: "Solid YoY revenue growth (~15%), clean FCF conversion, and conservative debt leverage [2]." },
      competitors: { score: 7, reason: "Defensible top-3 market share position backed by brand trust and client retention [3]." },
      customers: { score: 8, reason: "Large total addressable market ($85B) with low customer concentration risk [4]." },
      supplyChain: { score: 6, reason: "Multi-sourced vendor logistics network, though exposed to global freight inflation [5]." },
      industry: { score: 7, reason: "Favorable long-term secular growth tailwinds (6-8% CAGR) supporting strategic expansion." }
    },
    bearCaseRebuttal: `Addressing the Devil's Advocate's concern ("${keyQuestion}"): ${cName}'s disciplined capital management and high customer retention rates provide a strong buffer against potential economic deceleration. Operational diversification across markets mitigates localized sector downturns.`,
    groundingCheck: { groundingScore: 100, unverifiedClaims: [] }
  };
}
