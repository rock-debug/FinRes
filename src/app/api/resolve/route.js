import { NextResponse } from 'next/server';
import { searchCompany, getCompanyProfile } from '@/lib/tools/financial-data';
import { getGroqModel, getGeminiModel } from '@/lib/agents/llm';

// Local catalog of pre-defined conglomerates for zero-friction demo experience
const CONGLOMERATE_CATALOG = {
  RELIANCE: [
    { name: "Jio Platforms", industry: "Telecom & Digital Services", description: "India's largest telecom operator (450M+ users) and digital apps ecosystem." },
    { name: "Reliance Retail", industry: "Consumer Retail", description: "India's largest retailer across groceries, fashion, electronics, and e-commerce." },
    { name: "O2C (Oil-to-Chemicals)", industry: "Refining & Petrochemicals", description: "World's largest single-location refining complex in Jamnagar and chemicals supply chain." },
    { name: "Jio Financial Services", industry: "Financial Services & NBFC", description: "Digital lending, asset management (JV with BlackRock), insurance, and payments." },
    { name: "New Energy", industry: "Renewable Energy & Solar", description: "Gigafactories for solar panels, green hydrogen, and energy storage batteries." }
  ],
  AAPL: [
    { name: "iPhone & Hardware", industry: "Consumer Electronics", description: "Apple's core hardware business including iPhone, Mac, iPad, and Wearables." },
    { name: "Services", industry: "Digital Services & App Store", description: "High-margin App Store commissions, iCloud, Apple Music, Pay, and advertising." }
  ],
  TSLA: [
    { name: "Automotive (EV)", industry: "Electric Vehicles", description: "Design, manufacture, and sale of passenger vehicles (Model 3/Y, S/X, Cybertruck)." },
    { name: "Energy & Storage", industry: "Power Generation & Battery Storage", description: "Commercial Megapacks, residential Powerwalls, and solar roof systems." },
    { name: "Services & FSD", industry: "Autonomous Software & Supercharging", description: "Full Self-Driving subscriptions, Supercharger network access, and auto insurance." }
  ]
};

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');
  const ticker = searchParams.get('ticker');
  const detectSegments = searchParams.get('detectSegments');

  // Mode 1: Search company candidates
  if (query) {
    console.log(`[Resolve API] Searching for candidates: "${query}"`);
    try {
      const candidates = await searchCompany(query);
      
      // If no candidates found, return private company fallback
      if (candidates.length === 0) {
        return NextResponse.json({
          type: "candidates",
          candidates: [
            {
              name: query.trim(),
              ticker: null,
              exchange: null,
              exchangeFullName: null,
              currency: "USD",
              isPublic: false
            }
          ],
          autoResolved: true
        });
      }

      // Check if there is an exact case-insensitive match on name or ticker
      const exactMatch = candidates.find(c => 
        c.ticker.toLowerCase() === query.toLowerCase().trim() ||
        c.name.toLowerCase() === query.toLowerCase().trim()
      );

      return NextResponse.json({
        type: "candidates",
        candidates,
        autoResolved: candidates.length === 1 || !!exactMatch,
        exactMatchCandidate: exactMatch || null
      });
    } catch (e) {
      console.error("[Resolve API] Search error:", e);
      return NextResponse.json({ error: "Failed to resolve company candidates" }, { status: 500 });
    }
  }

  // Mode 2: Detect business segments (conglomerate check)
  if (ticker && detectSegments === 'true') {
    const symbol = ticker.toUpperCase();
    console.log(`[Resolve API] Detecting segments for ticker: ${symbol}`);

    // 1. Check local catalog first
    if (CONGLOMERATE_CATALOG[symbol]) {
      return NextResponse.json({
        type: "segments",
        companyName: symbol === 'RELIANCE' ? 'Reliance Industries Ltd' : symbol === 'AAPL' ? 'Apple Inc.' : 'Tesla Inc.',
        isConglomerate: true,
        segments: CONGLOMERATE_CATALOG[symbol]
      });
    }

    // 2. Try LLM detection using either Groq or Gemini
    const model = getGroqModel() || getGeminiModel();
    if (model) {
      try {
        const profile = await getCompanyProfile(symbol);
        const description = profile?.description || `${symbol} is a publicly traded company.`;
        const companyName = profile?.companyName || symbol;

        const prompt = `
Analyze the following company and description:
Company: ${companyName} (${symbol})
Description: ${description}

Determine if this company is a conglomerate that operates in distinct major business segments in DIFFERENT industries (e.g. telecom, oil, retail, financial services, green energy).
If it is a conglomerate with at least 2 distinct segments, return the segments.
Do NOT split unified product lines into segments (e.g. for a pure-play software firm, do not split into "Windows" and "Office" - keep it simple unless they are genuinely in different industries).

Return a valid JSON object matching this structure EXACTLY:
{
  "isConglomerate": true/false,
  "companyName": "Company Name",
  "segments": [
    {
      "name": "Segment Name",
      "industry": "Industry Category",
      "description": "Brief 1-sentence description"
    }
  ]
}
`;

        const response = await model.invoke([
          { role: "system", content: "You are a corporate analysis tool. You must output JSON only." },
          { role: "user", content: prompt }
        ]);

        const responseText = typeof response.content === 'string' ? response.content : JSON.stringify(response.content);
        const jsonStart = responseText.indexOf('{');
        const jsonEnd = responseText.lastIndexOf('}');
        if (jsonStart !== -1 && jsonEnd !== -1) {
          const cleanJson = responseText.slice(jsonStart, jsonEnd + 1);
          const parsed = JSON.parse(cleanJson);
          return NextResponse.json({
            type: "segments",
            companyName: parsed.companyName || companyName,
            isConglomerate: parsed.isConglomerate && parsed.segments?.length > 1,
            segments: parsed.segments || []
          });
        }
      } catch (e) {
        console.error("[Resolve API] LLM segment detection error, falling back:", e);
      }
    }

    // 3. Fallback: Default to not a conglomerate if no LLM and not in catalog
    return NextResponse.json({
      type: "segments",
      isConglomerate: false,
      segments: []
    });
  }

  return NextResponse.json({ error: "Missing query or ticker parameters" }, { status: 400 });
}
