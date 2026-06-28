'use client';

export default function Header() {
  return (
    <header style={styles.header} className="animate-fade-in">
      <div style={styles.container}>
        <div style={styles.logoContainer} onClick={() => window.location.href = '/'}>
          <span style={styles.logoIcon}>💎</span>
          <span style={styles.logoText}>Antigravity</span>
          <span style={styles.logoSubtext}>Investment Research</span>
        </div>
        <div style={styles.nav}>
          <a href="/" style={styles.navLink}>Search</a>
          <a href="https://github.com" target="_blank" rel="noreferrer" style={styles.navLink}>GitHub</a>
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    width: '100%',
    height: '64px',
    background: 'rgba(6, 6, 12, 0.6)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border-subtle)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  container: {
    maxWidth: '1200px',
    height: '100%',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
  },
  logoIcon: {
    fontSize: '1.25rem',
  },
  logoText: {
    fontSize: '1.1rem',
    fontWeight: 800,
    letterSpacing: '0.02em',
    color: 'var(--text-primary)',
  },
  logoSubtext: {
    fontSize: '0.75rem',
    fontWeight: 500,
    color: 'var(--text-muted)',
    borderLeft: '1px solid var(--border-subtle)',
    paddingLeft: '8px',
    marginLeft: '4px',
    display: 'none',
  },
  nav: {
    display: 'flex',
    gap: '24px',
  },
  navLink: {
    fontSize: '0.875rem',
    fontWeight: 500,
    color: 'var(--text-secondary)',
    transition: 'color var(--transition-fast)',
    ':hover': {
      color: 'var(--text-primary)',
    }
  }
};
