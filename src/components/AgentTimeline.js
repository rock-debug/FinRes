'use client';

export default function AgentTimeline({ activeAgent, completedAgents = [] }) {
  const steps = [
    {
      id: 'financial_analyst',
      name: 'Financial Analyst',
      description: 'Analyzing earnings, balance sheet & cash flows',
      icon: '📊'
    },
    {
      id: 'market_analyst',
      name: 'Market & Competitive Analyst',
      description: 'Evaluating TAM, competitors & industry trends',
      icon: '📈'
    },
    {
      id: 'qualitative_analyst',
      name: 'Management & Supply Chain Analyst',
      description: 'Reviewing corporate leadership & logistics resilience',
      icon: '👤'
    },
    {
      id: 'devils_advocate',
      name: 'Devil\'s Advocate',
      description: 'Constructing the adversarial bear case & risks',
      icon: '😈'
    },
    {
      id: 'cio_synthesizer',
      name: 'CIO Synthesizer',
      description: 'Running fact-checks & issuing investment verdict',
      icon: '🎯'
    }
  ];

  const getStatus = (stepId) => {
    if (completedAgents.includes(stepId)) return 'done';
    
    // In parallel phase, the first 3 run concurrently
    const parallelIds = ['financial_analyst', 'market_analyst', 'qualitative_analyst'];
    if (parallelIds.includes(stepId) && activeAgent === 'analyst_parallel') {
      return 'working';
    }
    
    if (activeAgent === stepId) return 'working';
    
    return 'pending';
  };

  return (
    <div style={styles.container} className="glass-panel animate-fade-in">
      <h3 style={styles.title}>Research Operations</h3>
      <div style={styles.timeline}>
        {steps.map((step, idx) => {
          const status = getStatus(step.id);
          return (
            <div key={step.id} style={styles.step}>
              {/* Connector Line */}
              {idx < steps.length - 1 && (
                <div 
                  style={{
                    ...styles.connector,
                    background: status === 'done' && getStatus(steps[idx+1].id) !== 'pending'
                      ? 'var(--accent-purple)' 
                      : 'var(--border-subtle)'
                  }} 
                />
              )}
              
              {/* Status Circle */}
              <div 
                style={{
                  ...styles.statusCircle,
                  backgroundColor: status === 'done' 
                    ? 'rgba(0, 214, 143, 0.1)' 
                    : status === 'working' 
                      ? 'rgba(142, 68, 173, 0.1)' 
                      : 'rgba(255,255,255,0.01)',
                  borderColor: status === 'done'
                    ? 'var(--accent-green)'
                    : status === 'working'
                      ? 'var(--accent-purple)'
                      : 'var(--border-subtle)',
                }}
                className={status === 'working' ? 'pulse-border-glow' : ''}
              >
                {status === 'done' ? (
                  <span style={styles.checkIcon}>✓</span>
                ) : (
                  <span style={styles.icon}>{step.icon}</span>
                )}
              </div>

              {/* Text Info */}
              <div style={styles.info}>
                <div style={styles.stepHeader}>
                  <h4 style={{
                    ...styles.stepName,
                    color: status === 'working' 
                      ? 'var(--text-primary)' 
                      : status === 'pending'
                        ? 'var(--text-muted)'
                        : 'var(--text-primary)'
                  }}>
                    {step.name}
                  </h4>
                  {status === 'working' && (
                    <span className="badge badge-purple" style={styles.workingBadge}>Working</span>
                  )}
                  {status === 'done' && (
                    <span className="badge badge-green" style={styles.workingBadge}>Complete</span>
                  )}
                </div>
                <p style={{
                  ...styles.stepDesc,
                  color: status === 'pending' ? 'var(--text-muted)' : 'var(--text-secondary)'
                }}>
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <style jsx global>{`
        @keyframes pulseBorder {
          0%, 100% {
            border-color: var(--accent-purple);
            box-shadow: 0 0 5px rgba(142, 68, 173, 0.2);
          }
          50% {
            border-color: var(--accent-blue);
            box-shadow: 0 0 15px rgba(50, 115, 220, 0.4);
          }
        }
        .pulse-border-glow {
          animation: pulseBorder 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    padding: '24px',
    height: 'fit-content',
    position: 'sticky',
    top: '88px',
  },
  title: {
    fontSize: '1rem',
    fontWeight: 700,
    marginBottom: '20px',
    letterSpacing: '0.03em',
    color: 'var(--text-primary)',
    textTransform: 'uppercase',
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
    position: 'relative',
  },
  step: {
    display: 'flex',
    gap: '16px',
    position: 'relative',
    zIndex: 1,
  },
  connector: {
    position: 'absolute',
    left: '20px',
    top: '40px',
    bottom: '-32px',
    width: '2px',
    zIndex: -1,
    transition: 'background var(--transition-normal)',
  },
  statusCircle: {
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    border: '2px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'border-color var(--transition-normal), background-color var(--transition-normal)',
  },
  checkIcon: {
    color: 'var(--accent-green)',
    fontWeight: 'bold',
    fontSize: '1.1rem',
  },
  icon: {
    fontSize: '1.1rem',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  stepHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  stepName: {
    fontSize: '0.925rem',
    fontWeight: 600,
  },
  stepDesc: {
    fontSize: '0.775rem',
    marginTop: '2px',
  },
  workingBadge: {
    padding: '2px 6px',
    fontSize: '0.625rem',
  }
};
