'use client';

import { useState } from 'react';

export default function SourcesPanel({ sources = [], groundingCheck }) {
  const [isOpen, setIsOpen] = useState(false);

  // Helper to compute freshness
  const getFreshness = (publishDate) => {
    if (!publishDate) return { label: 'Historical Data', class: 'badge-purple' };
    
    try {
      const pubDate = new Date(publishDate);
      const now = new Date('2026-06-26T19:12:08+05:30'); // Use frozen current local time
      const diffMs = now - pubDate;
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (diffDays < 0) return { label: 'Recent', class: 'badge-green' }; // fallback for dates slightly in future due to timezone
      if (diffDays < 30) return { label: `${diffDays}d ago - Recent`, class: 'badge-green' };
      if (diffDays < 180) {
        const months = Math.floor(diffDays / 30);
        return { label: `${months}m ago - Moderate`, class: 'badge-amber' };
      }
      
      const years = (diffDays / 365).toFixed(1);
      return { label: `${years}y ago - Historical`, class: 'badge-purple' };
    } catch (e) {
      return { label: 'Historical Data', class: 'badge-purple' };
    }
  };

  // Helper to compute reliability
  const getReliability = (url) => {
    if (!url) return { score: 5, tier: 'B', reason: 'Unspecified Source', class: 'badge-purple' };
    
    try {
      const hostname = new URL(url).hostname.toLowerCase();
      
      // Tier A: Official sources & premier financial news
      if (
        hostname.includes('sec.gov') || 
        hostname.includes('financialmodelingprep.com') || 
        hostname.includes('bloomberg.com') ||
        hostname.includes('reuters.com') ||
        hostname.includes('wsj.com') ||
        hostname.includes('ft.com') ||
        hostname.includes('economist.com') ||
        hostname.includes('gov.in')
      ) {
        return {
          score: 9,
          tier: 'Tier A',
          reason: 'Official Regulatory Filing or Premier Financial News',
          class: 'badge-green'
        };
      }

      // Tier B: General reputable news & official corporate sites
      if (
        hostname.includes('techcrunch.com') ||
        hostname.includes('forbes.com') ||
        hostname.includes('nytimes.com') ||
        hostname.includes('apple.com') ||
        hostname.includes('tesla.com') ||
        hostname.includes('ril.com') ||
        hostname.includes('marketwatch.com') ||
        hostname.includes('cnbc.com')
      ) {
        return {
          score: 7,
          tier: 'Tier B',
          reason: 'Reputable General News or Corporate Website',
          class: 'badge-blue'
        };
      }

      // Tier C: General web pages
      return {
        score: 4,
        tier: 'Tier C',
        reason: 'General Web Research / Unverified Source',
        class: 'badge-amber'
      };
    } catch (e) {
      return { score: 5, tier: 'Tier B', reason: 'Web Source', class: 'badge-purple' };
    }
  };

  const renderGroundingScorecard = () => {
    if (!groundingCheck) return null;
    
    const score = groundingCheck.groundingScore !== undefined ? groundingCheck.groundingScore : 100;
    const unverified = groundingCheck.unverifiedClaims || [];
    
    let scoreClass = 'badge-green';
    let borderStyle = { borderColor: 'var(--accent-green)' };
    if (score < 80) {
      scoreClass = 'badge-red';
      borderStyle = { borderColor: 'var(--accent-red)' };
    } else if (score < 95) {
      scoreClass = 'badge-amber';
      borderStyle = { borderColor: 'var(--accent-amber)' };
    }

    return (
      <div style={{ ...styles.groundingBox, ...borderStyle }}>
        <div style={styles.groundingHeader}>
          <span style={styles.groundingIcon}>🔒</span>
          <div style={styles.groundingText}>
            <h4 style={styles.groundingTitle}>AI Hallucination Grounding Check</h4>
            <p style={styles.groundingDesc}>CIO cross-references analyst claims with raw source snippets.</p>
          </div>
          <span className={`badge ${scoreClass}`} style={styles.groundingScoreBadge}>
            {score}% Grounded
          </span>
        </div>

        {unverified.length > 0 ? (
          <div style={styles.unverifiedList}>
            <h5 style={styles.unverifiedSectionTitle}>Flagged Unverified Claims:</h5>
            {unverified.map((claim, idx) => (
              <div key={idx} style={styles.unverifiedItem}>
                <div style={styles.unverifiedMeta}>
                  <span style={styles.unverifiedAgent}>[{claim.agent}]</span>
                  <span style={styles.unverifiedAlert}>⚠️ Hallucination Warning</span>
                </div>
                <p style={styles.unverifiedClaimText}>"{claim.claim}"</p>
                <p style={styles.unverifiedReason}>Reason: {claim.reason}</p>
              </div>
            ))}
          </div>
        ) : (
          <div style={styles.verifiedNotice}>
            <span style={styles.verifiedCheck}>✓</span> All key analyst claims have been verified against raw sources with no hallucinations detected.
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={styles.container}>
      {/* Toggle button */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        style={{
          ...styles.toggleBtn,
          borderColor: isOpen ? 'var(--accent-purple)' : 'var(--border-subtle)',
          backgroundColor: isOpen ? 'var(--bg-glass-active)' : 'var(--bg-glass)'
        }}
      >
        <span style={styles.toggleIcon}>{isOpen ? '✕' : '📚'}</span>
        <span style={styles.toggleText}>{isOpen ? 'Close Sources' : `Sources & Evidence (${sources.length})`}</span>
      </button>

      {/* Slide-out Drawer Panel */}
      {isOpen && (
        <div style={styles.drawer} className="glass-panel animate-fade-in">
          <div style={styles.drawerHeader}>
            <h3 style={styles.drawerTitle}>Citations & Verification</h3>
            <button onClick={() => setIsOpen(false)} style={styles.closeBtn}>✕</button>
          </div>

          <div style={styles.drawerContent}>
            {/* Grounding Check Results */}
            {renderGroundingScorecard()}

            {/* List of Sources */}
            <h4 style={styles.sourcesHeader}>Gathered Sources ({sources.length})</h4>
            <div style={styles.sourcesList}>
              {sources.map((source, idx) => {
                const freshness = getFreshness(source.publishDate);
                const reliability = getReliability(source.url);

                return (
                  <div key={idx} style={styles.sourceCard}>
                    <div style={styles.sourceNum}>[{idx + 1}]</div>
                    <div style={styles.sourceInfo}>
                      <div style={styles.sourceHeaderRow}>
                        <a href={source.url} target="_blank" rel="noreferrer" style={styles.sourceTitle}>
                          {source.title} 🔗
                        </a>
                      </div>
                      
                      {/* Freshness & Reliability Metadata Badges */}
                      <div style={styles.badgeRow}>
                        <span className={`badge ${freshness.class}`} style={styles.metaBadge}>
                          {freshness.label}
                        </span>
                        <span className={`badge ${reliability.class}`} style={styles.metaBadge} title={reliability.reason}>
                          {reliability.tier} [{reliability.score}/10]
                        </span>
                        <span style={styles.domainName}>
                          {new URL(source.url).hostname.replace('www.', '')}
                        </span>
                      </div>

                      {/* Evidence Snippet preview */}
                      <p style={styles.sourceSnippet}>
                        <strong>Excerpt:</strong> "{source.snippet.length > 250 ? source.snippet.slice(0, 250) + '...' : source.snippet}"
                      </p>
                      
                      <div style={styles.sourceFooter}>
                        <span style={styles.agentTag}>Used by: {source.usedBy}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    zIndex: 99,
  },
  toggleBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 20px',
    borderRadius: '30px',
    color: 'var(--text-primary)',
    border: '1px solid',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.875rem',
    boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
    transition: 'border-color var(--transition-fast), background-color var(--transition-fast)',
  },
  toggleIcon: {
    fontSize: '1rem',
  },
  toggleText: {
    letterSpacing: '0.02em',
  },
  drawer: {
    position: 'fixed',
    top: '80px',
    right: '24px',
    bottom: '96px',
    width: '420px',
    maxHeight: 'calc(100vh - 176px)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    zIndex: 98,
    animation: 'slideUp var(--transition-normal) forwards',
    backgroundColor: 'rgba(6, 6, 12, 0.95)',
    border: '1.5px solid var(--border-subtle)',
    boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
  },
  drawerHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '18px 24px',
    borderBottom: '1px solid var(--border-subtle)',
  },
  drawerTitle: {
    fontSize: '1rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    fontSize: '1rem',
    ':hover': {
      color: 'var(--text-primary)',
    }
  },
  drawerContent: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  groundingBox: {
    padding: '16px',
    borderRadius: '10px',
    border: '1px solid',
    background: 'rgba(255,255,255,0.01)',
  },
  groundingHeader: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
  },
  groundingIcon: {
    fontSize: '1.25rem',
  },
  groundingText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    flex: 1,
  },
  groundingTitle: {
    fontSize: '0.85rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  groundingDesc: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
  },
  groundingScoreBadge: {
    fontSize: '0.75rem',
    padding: '4px 10px',
  },
  unverifiedList: {
    marginTop: '14px',
    borderTop: '1px solid var(--border-subtle)',
    paddingTop: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  unverifiedSectionTitle: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: 'var(--accent-red)',
    textTransform: 'uppercase',
  },
  unverifiedItem: {
    background: 'rgba(255, 56, 96, 0.02)',
    border: '1px solid rgba(255, 56, 96, 0.1)',
    borderRadius: '6px',
    padding: '10px',
  },
  unverifiedMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.675rem',
    marginBottom: '4px',
  },
  unverifiedAgent: {
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
  },
  unverifiedAlert: {
    color: 'var(--accent-red)',
    fontWeight: 700,
  },
  unverifiedClaimText: {
    fontSize: '0.75rem',
    color: 'var(--text-primary)',
    fontWeight: 500,
    lineHeight: '1.4',
    fontStyle: 'italic',
  },
  unverifiedReason: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    marginTop: '4px',
    lineHeight: '1.3',
  },
  verifiedNotice: {
    marginTop: '12px',
    paddingTop: '10px',
    borderTop: '1px solid rgba(255,255,255,0.02)',
    fontSize: '0.75rem',
    color: 'var(--accent-green)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  verifiedCheck: {
    fontWeight: 'bold',
    fontSize: '1rem',
  },
  sourcesHeader: {
    fontSize: '0.8rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--text-primary)',
  },
  sourcesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  sourceCard: {
    display: 'flex',
    gap: '12px',
    background: 'rgba(255,255,255,0.01)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '8px',
    padding: '14px',
  },
  sourceNum: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.8rem',
    color: 'var(--accent-purple)',
    fontWeight: 700,
  },
  sourceInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1,
    overflow: 'hidden',
  },
  sourceHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  sourceTitle: {
    fontSize: '0.825rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    lineHeight: '1.4',
    wordBreak: 'break-word',
    transition: 'color var(--transition-fast)',
    ':hover': {
      color: 'var(--accent-purple)',
    }
  },
  badgeRow: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  metaBadge: {
    fontSize: '0.625rem',
    padding: '2px 6px',
  },
  domainName: {
    fontSize: '0.675rem',
    color: 'var(--text-muted)',
    marginLeft: '2px',
  },
  sourceSnippet: {
    fontSize: '0.75rem',
    lineHeight: '1.4',
    color: 'var(--text-secondary)',
    background: 'rgba(255,255,255,0.01)',
    padding: '8px',
    borderRadius: '6px',
    border: '1px solid rgba(255,255,255,0.02)',
  },
  sourceFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.675rem',
    color: 'var(--text-muted)',
  },
  agentTag: {
    fontFamily: 'var(--font-mono)',
  }
};
