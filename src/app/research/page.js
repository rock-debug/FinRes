'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import ResearchDashboard from '@/components/ResearchDashboard';

function ResearchContent() {
  const searchParams = useSearchParams();
  
  const name = searchParams.get('name');
  const ticker = searchParams.get('ticker') === 'null' ? null : searchParams.get('ticker');
  const isPublic = searchParams.get('isPublic') === 'true';
  const exchange = searchParams.get('exchange') === 'null' ? null : searchParams.get('exchange');
  const currency = searchParams.get('currency') || 'USD';
  const scope = searchParams.get('scope') || 'full';
  const segmentsString = searchParams.get('segments');
  
  const company = {
    name,
    ticker,
    isPublic,
    exchange,
    currency,
    scope,
    selectedSegments: segmentsString ? segmentsString.split(',') : null
  };

  if (!name) {
    return (
      <div style={styles.errorContainer}>
        <h3>No company selected</h3>
        <p>Please return to the landing page and search for a company.</p>
        <a href="/" style={styles.link}>Go Home</a>
      </div>
    );
  }

  return <ResearchDashboard company={company} />;
}

export default function ResearchPage() {
  return (
    <Suspense fallback={
      <div style={styles.loadingContainer}>
        <div className="spinner" />
        <span style={styles.loadingText}>Initializing Research Pipeline...</span>
      </div>
    }>
      <ResearchContent />
    </Suspense>
  );
}

const styles = {
  loadingContainer: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    backgroundColor: 'var(--bg-primary)',
    color: 'var(--text-primary)',
  },
  loadingText: {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  errorContainer: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    backgroundColor: 'var(--bg-primary)',
    color: 'var(--text-primary)',
    textAlign: 'center',
  },
  link: {
    color: 'var(--accent-purple)',
    fontWeight: 600,
    textDecoration: 'underline',
  }
};
