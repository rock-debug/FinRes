'use client';

import ScoreGauge from './ScoreGauge';

export default function VerdictCard({ report, compositeScore, isLoading }) {
  if (isLoading) {
    return (
      <div style={styles.card} className="glass-panel animate-fade-in">
        <div style={styles.loadingContainer}>
          <div className="skeleton" style={{ width: '100px', height: '100px', borderRadius: '50%', marginBottom: '16px' }} />
          <div className="skeleton" style={{ width: '200px', height: '24px', marginBottom: '8px' }} />
          <div className="skeleton" style={{ width: '150px', height: '16px' }} />
        </div>
      </div>
    );
  }

  if (!report) return null;

  const { verdict = 'HOLD', confidenceLevel = 'MEDIUM', summary = '', bearCaseRebuttal = '' } = report;

  // Determine styles based on verdict
  let verdictColor = 'var(--text-muted)';
  let verdictBg = 'var(--bg-glass)';
  let verdictGlow = '';

  if (verdict.includes('INVEST')) {
    verdictColor = 'var(--accent-green)';
    verdictBg = 'var(--accent-green-glow)';
    verdictGlow = 'glow-green';
  } else if (verdict.includes('PASS')) {
    verdictColor = 'var(--accent-red)';
    verdictBg = 'var(--accent-red-glow)';
    verdictGlow = 'glow-red';
  } else if (verdict.includes('HOLD')) {
    verdictColor = 'var(--accent-amber)';
    verdictBg = 'var(--accent-amber-glow)';
    verdictGlow = 'glow-amber';
  }

  return (
    <div style={styles.card} className={`glass-panel ${verdictGlow} animate-slide-up`}>
      <div style={styles.layout}>
        {/* Score & Verdict Column */}
        <div style={styles.gaugeColumn}>
          <ScoreGauge score={compositeScore} size={130} strokeWidth={10} />
          <div style={{ ...styles.verdictBadge, color: verdictColor, backgroundColor: verdictBg, borderColor: verdictColor }}>
            {verdict}
          </div>
          <div style={styles.metaRow}>
            <span style={styles.metaLabel}>Confidence:</span>
            <span style={styles.metaVal}>{confidenceLevel}</span>
          </div>
        </div>

        {/* Executive Summary Column */}
        <div style={styles.summaryColumn}>
          <h2 style={styles.title}>CIO Executive Verdict</h2>
          <p style={styles.summaryText}>{summary}</p>
          
          {bearCaseRebuttal && (
            <div style={styles.rebuttalBox}>
              <h4 style={styles.rebuttalTitle}>Adversarial Rebuttal (Addressing Devil's Advocate)</h4>
              <p style={styles.rebuttalText}>{bearCaseRebuttal}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: '32px',
    background: 'rgba(10, 10, 15, 0.4)',
    borderWidth: '1.5px',
    boxShadow: 'var(--shadow-lg)',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '32px 0',
  },
  layout: {
    display: 'flex',
    flexDirection: 'row',
    gap: '36px',
    alignItems: 'center',
    flexWrap: 'wrap', // wraps on mobile
  },
  gaugeColumn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
    flexShrink: 0,
    margin: '0 auto',
  },
  verdictBadge: {
    padding: '8px 20px',
    borderRadius: '24px',
    fontSize: '1rem',
    fontWeight: 800,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    border: '1.5px solid',
    textAlign: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
  },
  metaRow: {
    display: 'flex',
    gap: '6px',
    fontSize: '0.8rem',
  },
  metaLabel: {
    color: 'var(--text-secondary)',
  },
  metaVal: {
    color: 'var(--text-primary)',
    fontWeight: 600,
    textTransform: 'uppercase',
  },
  summaryColumn: {
    flex: 1,
    minWidth: '280px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  title: {
    fontSize: '1.4rem',
    fontWeight: 800,
    letterSpacing: '-0.02em',
    color: 'var(--text-primary)',
  },
  summaryText: {
    fontSize: '0.875rem',
    lineHeight: '1.7',
    color: 'var(--text-secondary)',
  },
  rebuttalBox: {
    borderLeft: '3px solid var(--accent-purple)',
    background: 'rgba(142, 68, 173, 0.02)',
    padding: '16px',
    borderRadius: '0 8px 8px 0',
    marginTop: '8px',
  },
  rebuttalTitle: {
    fontSize: '0.8rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
  },
  rebuttalText: {
    fontSize: '0.8rem',
    lineHeight: '1.5',
    color: 'var(--text-secondary)',
    fontStyle: 'italic',
  }
};
