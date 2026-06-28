'use client';

export default function PillarCard({ title, icon, pillarId, data, score, isLoading }) {
  
  const renderLoading = () => (
    <div style={styles.card} className="glass-panel animate-fade-in">
      <div style={styles.header}>
        <div style={styles.titleIcon}>
          <span style={styles.icon}>{icon}</span>
          <h3 style={styles.titleText}>{title}</h3>
        </div>
        <div className="skeleton" style={{ width: '40px', height: '24px', borderRadius: '12px' }} />
      </div>
      <div style={styles.content}>
        <div className="skeleton" style={{ width: '100%', height: '14px', marginBottom: '8px' }} />
        <div className="skeleton" style={{ width: '90%', height: '14px', marginBottom: '16px' }} />
        <div className="skeleton" style={{ width: '40%', height: '16px', marginBottom: '8px' }} />
        <div className="skeleton" style={{ width: '100%', height: '12px', marginBottom: '6px' }} />
        <div className="skeleton" style={{ width: '95%', height: '12px', marginBottom: '6px' }} />
      </div>
    </div>
  );

  if (isLoading) {
    return renderLoading();
  }

  // Determine score badge color
  let scoreBadgeClass = 'badge-purple';
  if (score !== undefined && score !== null) {
    const s = parseFloat(score);
    if (s >= 8.0) scoreBadgeClass = 'badge-green';
    else if (s >= 5.0) scoreBadgeClass = 'badge-amber';
    else scoreBadgeClass = 'badge-red';
  }

  // Specific rendering logic for the financial pillar data points table
  const renderFinancialTable = () => {
    if (!data?.dataPoints) return null;
    const { years = [], revenue = [], netIncome = [], grossMargin = [], operatingMargin = [], currency = 'USD' } = data.dataPoints;
    
    return (
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Metric ({currency})</th>
              {years.map(y => <th key={y} style={styles.thAlignRight}>{y}</th>)}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Revenue</td>
              {revenue.map((r, i) => <td key={i} style={styles.tdAlignRight}>{formatNumber(r)}</td>)}
            </tr>
            <tr>
              <td style={styles.td}>Net Income</td>
              {netIncome.map((n, i) => <td key={i} style={styles.tdAlignRight}>{formatNumber(n)}</td>)}
            </tr>
            <tr>
              <td style={styles.td}>Gross Margin</td>
              {grossMargin.map((m, i) => <td key={i} style={styles.tdAlignRight}>{m}</td>)}
            </tr>
            <tr>
              <td style={styles.td}>Operating Margin</td>
              {operatingMargin.map((m, i) => <td key={i} style={styles.tdAlignRight}>{m}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  const formatNumber = (num) => {
    if (!num) return '-';
    if (Math.abs(num) >= 1e9) return (num / 1e9).toFixed(1) + 'B';
    if (Math.abs(num) >= 1e5) return (num / 1e5).toFixed(1) + 'L';
    if (Math.abs(num) >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return num.toLocaleString();
  };

  // Custom details renderer based on pillar structure
  const renderPillarDetails = () => {
    if (pillarId === 'management' && data?.details) {
      const { ceo, insiderOwnership, stability, culture } = data.details;
      return (
        <div style={styles.detailsBox}>
          {ceo && <div style={styles.detailRow}><span style={styles.detailLabel}>CEO / Leadership:</span> <span style={styles.detailVal}>{ceo}</span></div>}
          {insiderOwnership && <div style={styles.detailRow}><span style={styles.detailLabel}>Insider Ownership:</span> <span style={styles.detailVal}>{insiderOwnership}</span></div>}
          {stability && <div style={styles.detailRow}><span style={styles.detailLabel}>Executive Stability:</span> <span style={styles.detailVal}>{stability}</span></div>}
          {culture && <div style={styles.detailRow}><span style={styles.detailLabel}>Culture / Signals:</span> <span style={styles.detailVal}>{culture}</span></div>}
        </div>
      );
    }

    if (pillarId === 'customers' && data?.details) {
      const { tam, concentration, satisfaction } = data.details;
      return (
        <div style={styles.detailsBox}>
          {tam && <div style={styles.detailRow}><span style={styles.detailLabel}>Addressable Market (TAM):</span> <span style={styles.detailVal}>{tam}</span></div>}
          {concentration && <div style={styles.detailRow}><span style={styles.detailLabel}>Customer Concentration:</span> <span style={styles.detailVal}>{concentration}</span></div>}
          {satisfaction && <div style={styles.detailRow}><span style={styles.detailLabel}>Satisfaction & Retention:</span> <span style={styles.detailVal}>{satisfaction}</span></div>}
        </div>
      );
    }

    if (pillarId === 'supplyChain' && data?.details) {
      const { concentration, bargainingPower, risks } = data.details;
      return (
        <div style={styles.detailsBox}>
          {concentration && <div style={styles.detailRow}><span style={styles.detailLabel}>Supplier Concentration:</span> <span style={styles.detailVal}>{concentration}</span></div>}
          {bargainingPower && <div style={styles.detailRow}><span style={styles.detailLabel}>Bargaining Power:</span> <span style={styles.detailVal}>{bargainingPower}</span></div>}
          {risks && <div style={styles.detailRow}><span style={styles.detailLabel}>Logistics & Material Risks:</span> <span style={styles.detailVal}>{risks}</span></div>}
        </div>
      );
    }

    if (pillarId === 'industry' && data?.details) {
      const { growthRate, entryBarriers, trends } = data.details;
      return (
        <div style={styles.detailsBox}>
          {growthRate && <div style={styles.detailRow}><span style={styles.detailLabel}>Industry Growth Rate:</span> <span style={styles.detailVal}>{growthRate}</span></div>}
          {entryBarriers && <div style={styles.detailRow}><span style={styles.detailLabel}>Barriers to Entry:</span> <span style={styles.detailVal}>{entryBarriers}</span></div>}
          {trends && Array.isArray(trends) && (
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Macro Trends:</span> 
              <span style={styles.detailVal}>{trends.join(' • ')}</span>
            </div>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <div style={styles.card} className="glass-panel animate-fade-in">
      <div style={styles.header}>
        <div style={styles.titleIcon}>
          <span style={styles.icon}>{icon}</span>
          <h3 style={styles.titleText}>{title}</h3>
        </div>
        {score !== undefined && score !== null ? (
          <span className={`badge ${scoreBadgeClass}`} style={styles.scoreBadge}>
            Score: {score}/10
          </span>
        ) : (
          <span className="badge badge-purple" style={styles.scoreBadge}>Analyzing</span>
        )}
      </div>

      <div style={styles.content}>
        <p style={styles.summary}>{data?.summary || 'Detailed analysis compiled by investment agents.'}</p>
        
        {/* Custom Pillar Details Box */}
        {renderPillarDetails()}

        {/* Render FMP Table for financials */}
        {pillarId === 'financials' && renderFinancialTable()}

        {/* Competitors List */}
        {pillarId === 'competitors' && data?.competitors && (
          <div style={styles.competitorsList}>
            <h4 style={styles.subTitle}>Top Competitors & Market Share</h4>
            <div style={styles.compGrid}>
              {data.competitors.map((c, idx) => (
                <div key={idx} style={styles.compItem}>
                  <div style={styles.compHeader}>
                    <span style={styles.compName}>{c.name}</span>
                    <span style={styles.compShare}>{c.marketShare}</span>
                  </div>
                  <p style={styles.compDetail}>{c.details}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Findings with Citations */}
        {data?.keyFindings && data.keyFindings.length > 0 && (
          <div style={styles.section}>
            <h4 style={styles.subTitle}>Key Findings & Evidence</h4>
            <ul style={styles.list}>
              {data.keyFindings.map((f, idx) => (
                <li key={idx} style={styles.listItem}>{f}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Strengths & Weaknesses Grid */}
        <div style={styles.swGrid}>
          {data?.strengths && data.strengths.length > 0 && (
            <div style={styles.swSection}>
              <h5 style={{ ...styles.swTitle, color: 'var(--accent-green)' }}>Strengths</h5>
              <ul style={styles.swList}>
                {data.strengths.map((s, idx) => (
                  <li key={idx} style={styles.swItem}>▲ {s}</li>
                ))}
              </ul>
            </div>
          )}
          {data?.weaknesses && data.weaknesses.length > 0 && (
            <div style={styles.swSection}>
              <h5 style={{ ...styles.swTitle, color: 'var(--accent-red)' }}>Weaknesses / Risks</h5>
              <ul style={styles.swList}>
                {data.weaknesses.map((w, idx) => (
                  <li key={idx} style={styles.swItem}>▼ {w}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    height: '100%',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--border-subtle)',
    paddingBottom: '12px',
  },
  titleIcon: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  icon: {
    fontSize: '1.25rem',
  },
  titleText: {
    fontSize: '1.05rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  scoreBadge: {
    fontSize: '0.7rem',
    padding: '4px 8px',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  summary: {
    fontSize: '0.85rem',
    lineHeight: '1.6',
    color: 'var(--text-secondary)',
  },
  detailsBox: {
    background: 'rgba(255,255,255,0.015)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '8px',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  detailRow: {
    fontSize: '0.775rem',
    lineHeight: '1.4',
  },
  detailLabel: {
    color: 'var(--text-primary)',
    fontWeight: 600,
  },
  detailVal: {
    color: 'var(--text-secondary)',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  subTitle: {
    fontSize: '0.8rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    color: 'var(--text-primary)',
    letterSpacing: '0.05em',
  },
  list: {
    listStyleType: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  listItem: {
    fontSize: '0.8rem',
    lineHeight: '1.5',
    color: 'var(--text-secondary)',
    paddingLeft: '14px',
    position: 'relative',
    '::before': {
      content: '"•"',
      position: 'absolute',
      left: 0,
      color: 'var(--accent-purple)',
      fontWeight: 'bold',
    }
  },
  swGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginTop: '8px',
    borderTop: '1px solid var(--border-subtle)',
    paddingTop: '16px',
  },
  swSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  swTitle: {
    fontSize: '0.75rem',
    fontWeight: 700,
    textTransform: 'uppercase',
  },
  swList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  swItem: {
    fontSize: '0.775rem',
    lineHeight: '1.4',
    color: 'var(--text-secondary)',
  },
  tableContainer: {
    overflowX: 'auto',
    border: '1px solid var(--border-subtle)',
    borderRadius: '8px',
    background: 'rgba(255,255,255,0.01)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.775rem',
    textAlign: 'left',
  },
  th: {
    padding: '8px 12px',
    borderBottom: '1px solid var(--border-subtle)',
    color: 'var(--text-primary)',
    fontWeight: 600,
  },
  thAlignRight: {
    padding: '8px 12px',
    borderBottom: '1px solid var(--border-subtle)',
    color: 'var(--text-primary)',
    fontWeight: 600,
    textAlign: 'right',
    fontFamily: 'var(--font-mono)',
  },
  td: {
    padding: '8px 12px',
    borderBottom: '1px solid var(--border-subtle)',
    color: 'var(--text-secondary)',
  },
  tdAlignRight: {
    padding: '8px 12px',
    borderBottom: '1px solid var(--border-subtle)',
    color: 'var(--text-primary)',
    textAlign: 'right',
    fontFamily: 'var(--font-mono)',
  },
  competitorsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  compGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  compItem: {
    background: 'rgba(255,255,255,0.01)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '8px',
    padding: '10px 12px',
  },
  compHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '4px',
  },
  compName: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  compShare: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: 'var(--accent-purple)',
    fontFamily: 'var(--font-mono)',
  },
  compDetail: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  }
};
