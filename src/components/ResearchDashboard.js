'use client';

import { useEffect, useState } from 'react';
import Header from './Header';
import AgentTimeline from './AgentTimeline';
import PillarCard from './PillarCard';
import DevilsAdvocateCard from './DevilsAdvocateCard';
import VerdictCard from './VerdictCard';
import SourcesPanel from './SourcesPanel';

export default function ResearchDashboard({ company }) {
  const [activeAgent, setActiveAgent] = useState('analyst_parallel'); // analyst_parallel, devils_advocate, cio_synthesizer, complete
  const [completedAgents, setCompletedAgents] = useState([]);
  
  // Reports states
  const [financialReport, setFinancialReport] = useState(null);
  const [marketReport, setMarketReport] = useState(null);
  const [qualitativeReport, setQualitativeReport] = useState(null);
  const [devilsAdvocateReport, setDevilsAdvocateReport] = useState(null);
  const [finalVerdict, setFinalVerdict] = useState(null);
  
  const [sources, setSources] = useState([]);
  const [error, setError] = useState(null);
  
  // Scoring
  const [pillarScores, setPillarScores] = useState({});
  const [groundingCheck, setGroundingCheck] = useState(null);

  useEffect(() => {
    if (!company) return;

    // Reset reports when switching company
    setFinancialReport(null);
    setMarketReport(null);
    setQualitativeReport(null);
    setDevilsAdvocateReport(null);
    setFinalVerdict(null);
    setSources([]);
    setPillarScores({});
    setCompletedAgents([]);
    setActiveAgent('analyst_parallel');

    const params = new URLSearchParams({
      companyName: company.name,
      ticker: company.ticker || 'null',
      isPublic: company.isPublic.toString(),
      exchange: company.exchange || 'null',
      analysisScope: company.scope || 'full',
      selectedSegments: company.selectedSegments ? company.selectedSegments.join(',') : ''
    });

    console.log("[Dashboard] Connecting to SSE research stream...");
    const eventSource = new EventSource(`/api/research?${params.toString()}`);

    // 1. Listen for analyst pillar updates
    eventSource.addEventListener('pillar_update', (event) => {
      const data = JSON.parse(event.data);
      console.log(`[Dashboard] Received pillar_update from: ${data.agent}`);
      
      if (data.agent === 'financial_analyst') {
        setFinancialReport(data.report);
        setCompletedAgents(prev => [...new Set([...prev, 'financial_analyst'])]);
      } else if (data.agent === 'market_analyst') {
        setMarketReport(data.report);
        setCompletedAgents(prev => [...new Set([...prev, 'market_analyst'])]);
      } else if (data.agent === 'qualitative_analyst') {
        setQualitativeReport(data.report);
        setCompletedAgents(prev => [...new Set([...prev, 'qualitative_analyst'])]);
      }
      
      if (data.sources) {
        setSources(prev => {
          const merged = [...prev, ...data.sources];
          const seen = new Set();
          return merged.filter(item => {
            if (!item.url) return true;
            if (seen.has(item.url)) return false;
            seen.add(item.url);
            return true;
          });
        });
      }
    });

    // 2. Listen for Devil's Advocate
    eventSource.addEventListener('devils_advocate', (event) => {
      const data = JSON.parse(event.data);
      console.log("[Dashboard] Received devils_advocate report");
      setDevilsAdvocateReport(data.report);
      setCompletedAgents(prev => [...new Set([...prev, 'devils_advocate'])]);
      setActiveAgent('cio_synthesizer');
    });

    // 3. Listen for final Verdict
    eventSource.addEventListener('verdict', (event) => {
      const data = JSON.parse(event.data);
      console.log("[Dashboard] Received final verdict report");
      setFinalVerdict(data.report);
      setPillarScores(data.pillarScores || {});
      setGroundingCheck(data.groundingCheck || null);
      setCompletedAgents(prev => [...new Set([...prev, 'cio_synthesizer'])]);
      setActiveAgent('complete');
    });

    // 4. Stream complete
    eventSource.addEventListener('complete', (event) => {
      console.log("[Dashboard] Research stream completed.");
      eventSource.close();
    });

    // 5. Handle stream errors
    eventSource.addEventListener('error', (event) => {
      console.error("[Dashboard] EventSource error:", event);
      setError("An error occurred while analyzing the company. Please check your API keys or try again.");
      eventSource.close();
    });

    return () => {
      eventSource.close();
    };
  }, [company]);

  useEffect(() => {
    const isAnalystsDone = 
      completedAgents.includes('financial_analyst') && 
      completedAgents.includes('market_analyst') && 
      completedAgents.includes('qualitative_analyst');
    
    if (isAnalystsDone && activeAgent === 'analyst_parallel') {
      setActiveAgent('devils_advocate');
    }
  }, [completedAgents, activeAgent]);

  const hasVerdict = !!finalVerdict;

  return (
    <div style={styles.container}>
      <Header />
      
      <main style={styles.main}>
        {/* Dashboard Title & Meta */}
        <div style={styles.titleRow} className="animate-fade-in">
          <div style={styles.titleTextColumn}>
            <div style={styles.scopeHeader}>
              <span className="badge badge-purple" style={styles.scopeBadge}>
                Scope: {company.scope === 'segment' ? 'Segment Analysis' : 'Consolidated Group'}
              </span>
              {company.scope === 'segment' && company.selectedSegments && (
                <span style={styles.segmentsLabel}>
                  ({company.selectedSegments.join(", ")})
                </span>
              )}
            </div>
            <h1 style={styles.companyTitle}>{company.name}</h1>
            <p style={styles.companyMeta}>
              {company.ticker && <span style={styles.metaBadge}>{company.ticker}</span>}
              {company.exchange && <span style={styles.metaBadge}>{company.exchange}</span>}
              <span style={styles.metaBadge}>{company.currency || 'USD'}</span>
              <span style={styles.metaBadge}>{company.isPublic ? 'Publicly Traded' : 'Private'}</span>
            </p>
          </div>
          
          {activeAgent !== 'complete' && (
            <div style={styles.researchingStatus}>
              <span className="pulsing-dot" />
              <span style={styles.statusText}>
                {activeAgent === 'analyst_parallel' 
                  ? 'Gathering raw fundamental data...' 
                  : activeAgent === 'devils_advocate' 
                    ? 'Devil\'s Advocate constructing bear case...' 
                    : 'CIO Synthesizing scores & verdict...'}
              </span>
            </div>
          )}
        </div>

        {error && (
          <div style={styles.errorBox} className="animate-fade-in">
            <span style={styles.errorIcon}>⚠️</span>
            <p style={styles.errorText}>{error}</p>
          </div>
        )}

        <div style={styles.layout}>
          {/* Main Grid: Pillar cards */}
          <div style={styles.dashboardGrid}>
            
            {/* 1. Final Verdict Card (Appears at top once ready) */}
            {hasVerdict && (
              <div style={styles.fullWidthCard}>
                <VerdictCard 
                  report={finalVerdict} 
                  compositeScore={finalVerdict.compositeScore} 
                  isLoading={false} 
                />
              </div>
            )}

            {/* 2. Parallel Analyst Pillar Cards */}
            <div style={styles.pillarGrid}>
              {/* Management Team (Pillar 1) */}
              <PillarCard
                title="Pillar 1: Management Team"
                icon="👔"
                pillarId="management"
                data={qualitativeReport ? {
                  summary: qualitativeReport.summary || `Corporate governance and executive leadership evaluation for ${company.name}.`,
                  details: qualitativeReport.management,
                  keyFindings: qualitativeReport.keyFindings,
                  strengths: qualitativeReport.strengths,
                  weaknesses: qualitativeReport.weaknesses
                } : null}
                score={pillarScores?.management}
                isLoading={!qualitativeReport}
              />

              {/* Financial Situation (Pillar 2) */}
              <PillarCard
                title="Pillar 2: Financial Situation"
                icon="📊"
                pillarId="financials"
                data={financialReport}
                score={pillarScores?.financials}
                isLoading={!financialReport}
              />

              {/* Competitors & Moat (Pillar 3) */}
              <PillarCard
                title="Pillar 3: Competitors & Moat"
                icon="🛡️"
                pillarId="competitors"
                data={marketReport}
                score={pillarScores?.competitors}
                isLoading={!marketReport}
              />

              {/* Customers & Market (Pillar 4) */}
              <PillarCard
                title="Pillar 4: Customers & Market"
                icon="👥"
                pillarId="customers"
                data={marketReport ? {
                  summary: marketReport.customers?.tam ? `Total Addressable Market (TAM): ${marketReport.customers.tam}. ${marketReport.customers.concentration || ''}` : marketReport.summary,
                  details: marketReport.customers,
                  keyFindings: marketReport.keyFindings,
                  strengths: marketReport.strengths,
                  weaknesses: marketReport.weaknesses
                } : null}
                score={pillarScores?.customers}
                isLoading={!marketReport}
              />

              {/* Suppliers & Supply Chain (Pillar 5) */}
              <PillarCard
                title="Pillar 5: Suppliers & Supply Chain"
                icon="🚚"
                pillarId="supplyChain"
                data={qualitativeReport ? {
                  summary: qualitativeReport.supplyChain?.concentration ? `Supplier Concentration: ${qualitativeReport.supplyChain.concentration}. ${qualitativeReport.supplyChain.risks || ''}` : qualitativeReport.summary,
                  details: qualitativeReport.supplyChain,
                  keyFindings: qualitativeReport.keyFindings,
                  strengths: qualitativeReport.strengths,
                  weaknesses: qualitativeReport.weaknesses
                } : null}
                score={pillarScores?.supplyChain}
                isLoading={!qualitativeReport}
              />

              {/* Industry & Macro (Pillar 6) */}
              <PillarCard
                title="Pillar 6: Industry & Macro"
                icon="🌍"
                pillarId="industry"
                data={marketReport ? {
                  summary: marketReport.industry?.growthRate ? `Industry Growth Rate: ${marketReport.industry.growthRate}. Barriers to Entry: ${marketReport.industry.entryBarriers || ''}` : marketReport.summary,
                  details: marketReport.industry,
                  keyFindings: marketReport.keyFindings,
                  strengths: marketReport.strengths,
                  weaknesses: marketReport.weaknesses
                } : null}
                score={pillarScores?.industry}
                isLoading={!marketReport}
              />
            </div>

            {/* 3. Devil's Advocate bear case card */}
            <div style={styles.fullWidthCard}>
              <DevilsAdvocateCard 
                report={devilsAdvocateReport} 
                isLoading={!devilsAdvocateReport && activeAgent !== 'complete'} 
              />
            </div>
          </div>

          {/* Right sidebar timeline indicator */}
          <div style={styles.sidebar}>
            <AgentTimeline activeAgent={activeAgent} completedAgents={completedAgents} />
          </div>
        </div>
      </main>

      {/* Floating Collapsible Sources Panel */}
      <SourcesPanel sources={sources} groundingCheck={groundingCheck} />

      <style jsx global>{`
        .pulsing-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--accent-purple);
          box-shadow: 0 0 10px var(--accent-purple);
          display: inline-block;
          animation: pulse 1.5s infinite ease-in-out;
        }
        @keyframes pulse {
          0%, 100% {
            transform: scale(0.9);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.2);
            opacity: 1;
            box-shadow: 0 0 15px var(--accent-purple);
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--bg-primary)',
  },
  main: {
    flex: 1,
    maxWidth: '1200px',
    width: '100%',
    margin: '0 auto',
    padding: '40px 24px 80px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
  },
  titleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: '20px',
    borderBottom: '1px solid var(--border-subtle)',
    paddingBottom: '24px',
  },
  titleTextColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  scopeHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  scopeBadge: {
    fontSize: '0.65rem',
    padding: '3px 8px',
  },
  segmentsLabel: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  companyTitle: {
    fontSize: '2.5rem',
    fontWeight: 800,
    letterSpacing: '-0.03em',
    color: 'var(--text-primary)',
    lineHeight: '1.1',
  },
  companyMeta: {
    display: 'flex',
    gap: '8px',
    marginTop: '4px',
  },
  metaBadge: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid var(--border-subtle)',
    padding: '2px 8px',
    borderRadius: '4px',
    fontWeight: 500,
  },
  researchingStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'var(--bg-glass)',
    border: '1px solid var(--border-subtle)',
    padding: '10px 18px',
    borderRadius: '24px',
  },
  statusText: {
    fontSize: '0.825rem',
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  errorBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: 'var(--accent-red-glow)',
    border: '1px solid rgba(255, 56, 96, 0.25)',
    borderRadius: '12px',
    padding: '16px 20px',
  },
  errorIcon: {
    fontSize: '1.25rem',
  },
  errorText: {
    fontSize: '0.875rem',
    color: 'var(--accent-red)',
    fontWeight: 500,
  },
  layout: {
    display: 'flex',
    gap: '32px',
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  dashboardGrid: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    minWidth: 0,
  },
  fullWidthCard: {
    width: '100%',
  },
  pillarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
    gap: '24px',
    width: '100%',
  },
  sidebar: {
    width: '320px',
    flexShrink: 0,
    display: 'none',
  }
};
