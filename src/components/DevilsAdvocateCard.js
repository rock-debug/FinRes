'use client';

export default function DevilsAdvocateCard({ report, isLoading }) {
  if (isLoading) {
    return (
      <div style={styles.card} className="glass-panel animate-fade-in">
        <div style={styles.header}>
          <div style={styles.titleIcon}>
            <span style={styles.icon}>😈</span>
            <h3 style={styles.titleText}>Devil's Advocate Bear Case</h3>
          </div>
          <div className="skeleton" style={{ width: '60px', height: '20px', borderRadius: '10px' }} />
        </div>
        <div style={styles.content}>
          <div className="skeleton" style={{ width: '100%', height: '14px', marginBottom: '8px' }} />
          <div className="skeleton" style={{ width: '90%', height: '14px' }} />
        </div>
      </div>
    );
  }

  if (!report) return null;

  const { summary = '', riskLevel = 'MEDIUM', risks = {}, keyQuestion = '' } = report;

  // Determine badge style
  let badgeClass = 'badge-purple';
  if (riskLevel.toUpperCase() === 'CRITICAL') badgeClass = 'badge-red glow-red';
  else if (riskLevel.toUpperCase() === 'HIGH') badgeClass = 'badge-red';
  else if (riskLevel.toUpperCase() === 'MEDIUM') badgeClass = 'badge-amber';
  else if (riskLevel.toUpperCase() === 'LOW') badgeClass = 'badge-green';

  const riskCategories = [
    { key: 'financial', title: 'Financial Risks', icon: '💰' },
    { key: 'competitive', title: 'Moat & Competitive Risks', icon: '🛡️' },
    { key: 'management', title: 'Management & Governance', icon: '👔' },
    { key: 'macro', title: 'Macro & Supply Chain', icon: '🌍' },
    { key: 'valuation', title: 'Valuation Risks', icon: '📊' }
  ];

  return (
    <div style={styles.card} className="glass-panel animate-fade-in">
      <div style={styles.header}>
        <div style={styles.titleIcon}>
          <span style={styles.icon}>😈</span>
          <h3 style={styles.titleText}>Devil's Advocate Bear Case</h3>
        </div>
        <span className={`badge ${badgeClass}`} style={styles.badge}>
          Risk: {riskLevel}
        </span>
      </div>

      <div style={styles.content}>
        <p style={styles.summary}>{summary}</p>

        {/* Key adversarial question */}
        {keyQuestion && (
          <div style={styles.questionBox}>
            <span style={styles.questionIcon}>❓</span>
            <div style={styles.questionContent}>
              <h5 style={styles.questionLabel}>The Critical Concern</h5>
              <p style={styles.questionText}>{keyQuestion}</p>
            </div>
          </div>
        )}

        {/* Detailed Risk Breakdown */}
        <div style={styles.risksGrid}>
          {riskCategories.map(cat => {
            const list = risks[cat.key];
            if (!list || list.length === 0) return null;
            return (
              <div key={cat.key} style={styles.categoryBlock}>
                <div style={styles.catHeader}>
                  <span>{cat.icon}</span>
                  <h4 style={styles.catTitle}>{cat.title}</h4>
                </div>
                <ul style={styles.list}>
                  {list.map((r, i) => (
                    <li key={i} style={styles.listItem}>{r}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: '24px',
    border: '1.5px dashed rgba(255, 77, 106, 0.25)', // Devil's Advocate card has a distinct dashed border
    background: 'rgba(255, 77, 106, 0.01)',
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
  badge: {
    fontSize: '0.7rem',
    padding: '4px 8px',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginTop: '8px',
  },
  summary: {
    fontSize: '0.85rem',
    lineHeight: '1.6',
    color: 'var(--text-secondary)',
    fontStyle: 'italic',
  },
  questionBox: {
    display: 'flex',
    gap: '12px',
    padding: '16px',
    background: 'rgba(255, 77, 106, 0.05)',
    border: '1px solid rgba(255, 77, 106, 0.2)',
    borderRadius: '8px',
  },
  questionIcon: {
    fontSize: '1.25rem',
    lineHeight: '1',
  },
  questionContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  questionLabel: {
    fontSize: '0.725rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    color: 'var(--accent-red)',
    letterSpacing: '0.05em',
  },
  questionText: {
    fontSize: '0.825rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    lineHeight: '1.4',
  },
  risksGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
  },
  categoryBlock: {
    background: 'rgba(255,255,255,0.01)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '8px',
    padding: '16px',
  },
  catHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '10px',
    borderBottom: '1px solid rgba(255,255,255,0.02)',
    paddingBottom: '6px',
  },
  catTitle: {
    fontSize: '0.8rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  list: {
    listStyleType: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  listItem: {
    fontSize: '0.775rem',
    lineHeight: '1.4',
    color: 'var(--text-secondary)',
    position: 'relative',
    paddingLeft: '12px',
    '::before': {
      content: '"-"',
      position: 'absolute',
      left: 0,
      color: 'var(--accent-red)',
    }
  }
};
