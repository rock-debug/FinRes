'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import CompanyPicker from '@/components/CompanyPicker';
import SegmentPicker from '@/components/SegmentPicker';

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');

  // Disambiguation / Conglomerate states
  const [candidates, setCandidates] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [segments, setSegments] = useState(null);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setLoadingText('Searching for company...');
    setError(null);

    try {
      // 1. Fetch search candidates
      const res = await fetch(`/api/resolve?query=${encodeURIComponent(query.trim())}`);
      if (!res.ok) throw new Error('Search failed');
      const data = await res.json();

      if (data.candidates && data.candidates.length > 0) {
        if (data.autoResolved) {
          // Skip picker if auto-resolved (1 candidate or exact match)
          const chosen = data.exactMatchCandidate || data.candidates[0];
          await handleCandidateChosen(chosen);
        } else {
          setCandidates(data.candidates);
          setLoading(false);
        }
      } else {
        // Fallback for private company
        await handleCandidateChosen({
          name: query.trim(),
          ticker: null,
          exchange: null,
          currency: 'USD',
          isPublic: false
        });
      }
    } catch (err) {
      console.error(err);
      setError('Failed to resolve company. Please try again.');
      setLoading(false);
    }
  };

  const handleCandidateChosen = async (candidate) => {
    setCandidates(null);
    setSelectedCandidate(candidate);
    setLoading(true);
    setLoadingText('Checking for conglomerate segments...');

    if (!candidate.isPublic || !candidate.ticker) {
      // Private companies skip segment picker
      navigateToResearch(candidate, 'full', null);
      return;
    }

    try {
      // 2. Fetch segment detection
      const res = await fetch(`/api/resolve?ticker=${candidate.ticker}&detectSegments=true`);
      if (!res.ok) throw new Error('Segment check failed');
      const data = await res.json();

      if (data.isConglomerate && data.segments && data.segments.length > 0) {
        setSegments(data.segments);
        setLoading(false);
      } else {
        // Not a conglomerate, proceed directly
        navigateToResearch(candidate, 'full', null);
      }
    } catch (err) {
      console.error(err);
      // Fallback: proceed to research consolidated company
      navigateToResearch(candidate, 'full', null);
    }
  };

  const handleSegmentSelection = (scopeData) => {
    setSegments(null);
    navigateToResearch(
      selectedCandidate,
      scopeData.scope,
      scopeData.scope === 'segment' ? scopeData.selectedSegments : null
    );
  };

  const navigateToResearch = (candidate, scope, selectedSegments) => {
    setLoading(true);
    setLoadingText('Initializing research pipelines...');
    
    const params = new URLSearchParams({
      name: candidate.name,
      ticker: candidate.ticker || 'null',
      isPublic: candidate.isPublic.toString(),
      exchange: candidate.exchange || 'null',
      currency: candidate.currency || 'USD',
      scope: scope,
      segments: selectedSegments ? selectedSegments.join(',') : ''
    });

    router.push(`/research?${params.toString()}`);
  };

  const [error, setError] = useState(null);

  // Quick select examples
  const examples = [
    { name: 'Apple Inc.', query: 'apple' },
    { name: 'Reliance Industries', query: 'reliance' },
    { name: 'Tesla, Inc.', query: 'tesla' }
  ];

  return (
    <div style={styles.container}>
      <Header />

      <main style={styles.main} className="animate-fade-in">
        {/* Background Grid Accent */}
        <div style={styles.bgGrid} />

        {/* Hero Content */}
        <div style={styles.heroSection}>
          <h1 style={styles.title}>AI Investment Research Agent</h1>
          <p style={styles.subtitle}>
            Enter any company. Our multi-agent LangGraph pipeline gathers financials, critiques risks, and delivers an objective <strong>Invest / Pass</strong> verdict.
          </p>

          {/* Search Box */}
          <form style={styles.searchForm} onSubmit={handleSearch}>
            <div style={styles.searchContainer} className="glass-panel">
              <span style={styles.searchIcon}>🔍</span>
              <input
                type="text"
                placeholder="Search company (e.g. Apple, Reliance, Tesla)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={styles.searchInput}
                disabled={loading}
              />
              <button 
                type="submit" 
                style={styles.searchButton}
                disabled={loading || !query.trim()}
              >
                {loading ? 'Analyzing...' : 'Research'}
              </button>
            </div>
          </form>

          {/* Error Message */}
          {error && (
            <p style={styles.errorText} className="animate-fade-in">
              {error}
            </p>
          )}

          {/* Loading Indicator */}
          {loading && (
            <div style={styles.loaderRow} className="animate-fade-in">
              <div className="spinner" />
              <span style={styles.loaderText}>{loadingText}</span>
            </div>
          )}

          {/* Quick Start Examples */}
          {!loading && (
            <div style={styles.examplesRow}>
              <span style={styles.examplesLabel}>Quick Start:</span>
              <div style={styles.chips}>
                {examples.map(ex => (
                  <button
                    key={ex.name}
                    style={styles.chip}
                    onClick={() => {
                      setQuery(ex.query);
                      // Trigger search directly using standard call
                      setTimeout(() => {
                        const btn = document.querySelector('button[type="submit"]');
                        if (btn) btn.click();
                      }, 100);
                    }}
                  >
                    {ex.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Disambiguation Modal overlays */}
      {candidates && (
        <CompanyPicker
          candidates={candidates}
          onSelect={handleCandidateChosen}
          onCancel={() => {
            setCandidates(null);
            setLoading(false);
          }}
        />
      )}

      {/* Conglomerate Segment Selector modal overlay */}
      {segments && selectedCandidate && (
        <SegmentPicker
          companyName={selectedCandidate.name}
          segments={segments}
          onConfirm={handleSegmentSelection}
          onCancel={() => {
            setSegments(null);
            setLoading(false);
          }}
        />
      )}

      <style jsx global>{`
        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255,255,255,0.05);
          border-top-color: var(--accent-purple);
          border-radius: 50%;
          animation: spin 0.8s infinite linear;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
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
    position: 'relative',
    overflow: 'hidden',
  },
  main: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 24px',
    position: 'relative',
    zIndex: 1,
  },
  bgGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage: `radial-gradient(var(--border-subtle) 1px, transparent 1px)`,
    backgroundSize: '30px 30px',
    opacity: 0.15,
    zIndex: -1,
    maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 70%)',
    WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent 70%)',
  },
  heroSection: {
    maxWidth: '680px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 800,
    lineHeight: '1.05',
    letterSpacing: '-0.04em',
    backgroundImage: 'linear-gradient(135deg, var(--text-primary) 30%, var(--text-secondary) 100%)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    color: 'transparent',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1rem',
    lineHeight: '1.6',
    color: 'var(--text-secondary)',
  },
  searchForm: {
    width: '100%',
    marginTop: '12px',
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 8px 8px 18px',
    borderRadius: '40px',
    width: '100%',
    boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
  },
  searchIcon: {
    fontSize: '1.1rem',
    color: 'var(--text-muted)',
  },
  searchInput: {
    flex: 1,
    background: 'none',
    border: 'none',
    color: 'var(--text-primary)',
    fontSize: '0.95rem',
    outline: 'none',
    width: '100%',
  },
  searchButton: {
    backgroundColor: 'var(--accent-purple)',
    border: 'none',
    borderRadius: '30px',
    color: 'var(--text-primary)',
    padding: '12px 28px',
    fontSize: '0.9rem',
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: 'var(--shadow-glow)',
    transition: 'transform var(--transition-fast), opacity var(--transition-fast)',
    ':hover': {
      transform: 'translateY(-1px)',
    }
  },
  errorText: {
    fontSize: '0.85rem',
    color: 'var(--accent-red)',
    fontWeight: 500,
  },
  loaderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginTop: '8px',
  },
  loaderText: {
    fontSize: '0.825rem',
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  examplesRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginTop: '16px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  examplesLabel: {
    fontSize: '0.775rem',
    color: 'var(--text-muted)',
    fontWeight: 600,
  },
  chips: {
    display: 'flex',
    gap: '8px',
  },
  chip: {
    background: 'var(--bg-glass)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '16px',
    color: 'var(--text-secondary)',
    padding: '4px 12px',
    fontSize: '0.75rem',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    ':hover': {
      borderColor: 'var(--accent-purple)',
      color: 'var(--text-primary)',
      background: 'var(--bg-glass-hover)',
    }
  }
};
