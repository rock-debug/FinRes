'use client';

export default function CompanyPicker({ candidates = [], onSelect, onCancel }) {
  return (
    <div style={styles.overlay} className="animate-fade-in">
      <div style={styles.modal} className="glass-panel animate-slide-up">
        <div style={styles.header}>
          <h3 style={styles.title}>Disambiguate Company</h3>
          <p style={styles.desc}>Multiple matches found. Select the correct company to begin research.</p>
        </div>

        <div style={styles.list}>
          {candidates.map((c, idx) => (
            <div 
              key={idx} 
              style={styles.card} 
              onClick={() => onSelect(c)}
              className="glass-panel"
            >
              <div style={styles.cardHeader}>
                <h4 style={styles.cardName}>{c.name}</h4>
                {c.ticker && (
                  <span className="badge badge-purple" style={styles.tickerBadge}>
                    {c.ticker}
                  </span>
                )}
              </div>
              <div style={styles.cardMeta}>
                {c.exchange && <span style={styles.metaItem}>🏛️ {c.exchange}</span>}
                <span style={styles.metaItem}>💵 {c.currency}</span>
                <span style={styles.metaItem}>
                  {c.isPublic ? '🌐 Publicly Traded' : '🔒 Private Company'}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.footer}>
          <button style={styles.cancelBtn} onClick={onCancel}>
            Cancel & Search Again
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(3, 3, 6, 0.8)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 200,
    padding: '24px',
  },
  modal: {
    width: '100%',
    maxWidth: '520px',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '16px',
    boxShadow: 'var(--shadow-lg)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    padding: '24px',
    borderBottom: '1px solid var(--border-subtle)',
  },
  title: {
    fontSize: '1.2rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: '6px',
  },
  desc: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  },
  list: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    maxHeight: '360px',
    overflowY: 'auto',
  },
  card: {
    padding: '16px',
    cursor: 'pointer',
    background: 'var(--bg-glass)',
    border: '1px solid var(--border-subtle)',
    transition: 'border-color var(--transition-fast), background var(--transition-fast)',
    ':hover': {
      borderColor: 'var(--accent-purple)',
      background: 'var(--bg-glass-hover)',
    }
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  cardName: {
    fontSize: '0.925rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  tickerBadge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.675rem',
    padding: '2px 6px',
  },
  cardMeta: {
    display: 'flex',
    gap: '14px',
    fontSize: '0.725rem',
    color: 'var(--text-secondary)',
  },
  metaItem: {
    display: 'inline-flex',
    alignItems: 'center',
  },
  footer: {
    padding: '16px 24px',
    borderTop: '1px solid var(--border-subtle)',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  cancelBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    fontSize: '0.825rem',
    fontWeight: 500,
    transition: 'color var(--transition-fast)',
    ':hover': {
      color: 'var(--text-primary)',
    }
  }
};
