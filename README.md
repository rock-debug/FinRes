# AI Investment Research Agent (Antigravity)

A premium, full-stack AI-driven investment research platform built with Next.js 14 and LangGraph.js. The agent evaluates companies across **6 core pillars**, stress-tests investment theses with an adversarial **Devil's Advocate** critic, performs real-time **AI Hallucination & Grounding checks**, and streams live results pillar-by-pillar to a sleek glassmorphic dashboard.

---

## 📌 1. Overview

Evaluating companies requires analyzing both quantitative metrics and qualitative qualitative signals across multiple domains. **Antigravity AI Investment Research Agent** automates this process by deploying a team of specialized AI agents:

- **6-Pillar Evaluation Framework**: Evaluates Management (15%), Financial Situation (25%), Competitors & Moat (20%), Customers & Market (15%), Suppliers & Supply Chain (10%), and Industry & Macro (15%).
- **Conglomerate Disambiguation & Segment Scoping**: Automatically detects conglomerates (e.g., Reliance Industries, Apple, Tesla) and allows users to run analysis either on specific business segments (e.g., Jio Platforms, Services) or on the consolidated group.
- **Source Verification & Grounding**: Tracks publication freshness, rates domain reliability (Tiers A, B, C), and cross-references analyst claims against raw sources to calculate an AI Grounding Score (0–100%).
- **Real-Time Streaming UX**: Uses Server-Sent Events (SSE) to push agent updates, financial tables, and scores live as research progresses.

---

## ⚙️ 2. How to Run It

### Environment Requirements
- **Node.js**: v18.0.0 or higher
- **Package Manager**: `npm`

### Step 1: Clone & Install Dependencies
```bash
git clone <repository-url>
cd "InsideIIM Assignment"
npm install --legacy-peer-deps
```

### Step 2: Configure API Keys
Copy `.env.example` to create `.env.local`:
```bash
cp .env.example .env.local
```
Edit `.env.local` with your API keys:
```env
GROQ_API_KEY=gsk_your_groq_key_here
GOOGLE_API_KEY=AIzaSy_your_gemini_key_here
TAVILY_API_KEY=tvly-your_tavily_key_here
FMP_API_KEY=your_fmp_key_here
```

*Note on Keys*: 
- **Groq**: Obtain free key at [console.groq.com](https://console.groq.com)
- **Google Gemini**: Obtain free key at [aistudio.google.com](https://aistudio.google.com)
- **Tavily**: Obtain free key at [tavily.com](https://tavily.com)
- **Financial Modeling Prep (FMP)**: Obtain free key at [financialmodelingprep.com](https://site.financialmodelingprep.com)

*Zero-Friction Fallback*: The application features **automatic local mock fallbacks** for all APIs and LLMs. If any API key is missing or encounters rate limits, the app seamlessly provides realistic financial statements and research data so the entire workflow can be evaluated out-of-the-box.

### Step 3: Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ 3. How It Works (Approach & Architecture)

### Multi-Agent LangGraph Execution Pipeline

The core orchestration is managed by a graph using `@langchain/langgraph` featuring parallel fan-out and sequential fan-in execution:

```
       START (receives company & segment scope)
         │
         ├───────────────────┼───────────────────┐
         ▼                   ▼                   ▼
[financial_analyst]   [market_analyst]   [qualitative_analyst]   (Parallel Fan-Out)
         │                   │                   │
         └───────────────────┼───────────────────┘
                             ▼
                     [devils_advocate]                           (Sequential Bear Case)
                             │
                             ▼
                     [cio_synthesizer]                           (Scoring & Grounding Check)
                             │
                             ▼
                            END
```

1. **Company Resolution & Scope Detection (`/api/resolve`)**:
   - Disambiguates search queries and detects if the company is a conglomerate with distinct divisions.
2. **Parallel Analyst Phase**:
   - `financial_analyst`: Queries FMP API (or web search) for 3 years of Income Statements, Balance Sheets, Cash Flows, and Ratios (Pillar 2).
   - `market_analyst`: Queries Tavily web/news search for TAM, competitor market shares, and Buffett competitive moats (Pillars 3, 4, 6).
   - `qualitative_analyst`: Queries leadership stability, insider ownership, culture, and supply chain concentration (Pillars 1, 5).
3. **Sequential Bear Case (`devils_advocate`)**:
   - Reads all 3 analyst reports and constructs an adversarial bear case highlighting financial risks, moat erosion, and key vulnerabilities.
4. **Final Synthesis & Grounding (`cio_synthesizer`)**:
   - Fact-checks analyst claims against raw source excerpts, calculates a Grounding Score, scores all 6 pillars (1-10), writes rebuttals to the Devil's Advocate, and issues a final **Invest / Hold / Pass** verdict.

---

## 💡 4. Key Decisions & Trade-Offs

| Decision | Rationale | Trade-Off / Alternative |
|---|---|---|
| **Dual-LLM Routing (Groq + Gemini)** | Groq (Llama 3.3 70B) provides sub-second tool responses for data-gathering analysts and the Devil's Advocate. Google Gemini (2.5 Flash) provides deep reasoning for scoring and fact-checking. | Prevents model bias (Gemini evaluating Gemini's own critique) and balances speed with reasoning depth. |
| **Vanilla CSS over Tailwind** | Provides complete control over modern glassmorphic styling, custom circular SVG score gauges, and smooth keyframe animations without utility class clutter. | Requires writing dedicated CSS variables and style objects. |
| **Server-Sent Events (SSE) over WebSockets** | Simple unidirectional server-to-client streaming natively supported by Next.js App Router handlers. | WebSockets would allow bidirectional communication, but SSE is cleaner for streaming linear research execution. |
| **Local Mock Fallbacks** | Guarantees 100% uptime and testing reliability even without active API keys or when third-party APIs hit rate limits. | Adds initial boilerplate to mock data generators (`src/lib/utils/mock-data.js`). |
| **Omission of Heavy DB Caching** | Focused engineering effort on agent execution, SSE streaming UI, and hallucination grounding checks. | Duplicate searches query APIs/LLMs rather than serving cached database results. |

---

## 📊 5. Example Runs & Output

Below are summaries of research execution on sample companies:

### 1. Apple Inc. (`AAPL`)
- **Scope**: Consolidated Group
- **Verdict**: `INVEST` | **Composite Score**: `7.75 / 10` | **Grounding Score**: `100%`
- **Pillar Scores**: Management: 9, Financials: 8, Competitors: 9, Customers: 9, Supply Chain: 5, Industry: 7
- **Devil's Advocate Risk**: High (Hardware saturation & App Store regulatory suits)
- **CIO Rebuttal**: Ecosystem lock-in (2B+ active devices) and high-margin Services (72% gross margin) insulate Apple against potential App Store commission reductions.

### 2. Reliance Industries Ltd (`RELIANCE` -> Segment: `Jio Platforms`)
- **Scope**: Segment-Level Analysis (Telecom & Digital Services)
- **Verdict**: `INVEST` | **Composite Score**: `7.65 / 10` | **Grounding Score**: `100%`
- **Pillar Scores**: Management: 8, Financials: 8, Competitors: 9, Customers: 8, Supply Chain: 6, Industry: 7
- **Devil's Advocate Risk**: Medium (High 5G CapEx intensity & low ARPU relative to global peers)
- **CIO Rebuttal**: Peak CapEx has passed, paving the way for FCF expansion. Recent 15-20% tariff hikes demonstrated strong consumer price inelasticity.

### 3. Tesla, Inc. (`TSLA`)
- **Scope**: Consolidated Group
- **Verdict**: `HOLD` | **Composite Score**: `6.25 / 10` | **Grounding Score**: `95%`
- **Pillar Scores**: Management: 6, Financials: 6, Competitors: 7, Customers: 8, Supply Chain: 5, Industry: 6
- **Devil's Advocate Risk**: Critical (Compressed automotive gross margins from 25.6% to 18.2% & heavy BYD competition)
- **CIO Rebuttal**: High valuation multiple (55.4 P/E) relies on FSD/robotics timeline. FCF and cash cushion ($29B) support near-term operations, justifying a HOLD.

---

## 🚀 6. What I Would Improve With More Time

1. **Interactive Financial Charts**: Add Recharts or Chart.js to visualize historical revenue, net income, and margin trends directly inside `PillarCard.js`.
2. **Persistent Database Layer**: Implement Redis or PostgreSQL caching to store completed research reports, enabling instant re-loads and reducing API token usage.
3. **Downloadable PDF Reports**: Add an export feature generating professionally formatted PDF investment memos.
4. **Real-time Price Tickers**: Integrate WebSocket feeds for live stock price streaming on the dashboard header.

---

## 🎁 7. BONUS: LLM Chat Session Transcripts & Logs

In accordance with the assignment mandate, **complete LLM chat session transcripts and execution trajectories** recorded during the build process are included in this repository.

- **Location**: `/llm_chat_logs/`
  - `transcript.jsonl`: Compact, step-by-step transcript log containing user requests, model responses, and tool invocation trajectories.
  - `transcript_full.jsonl`: Untruncated transcript log containing full raw tool outputs and agent reasoning.

These logs offer complete visibility into the iterative prompt design, state schema planning, and architectural refinements made while pairing with the AI assistant.
