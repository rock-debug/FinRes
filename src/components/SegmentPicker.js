'use client';

import { useState } from 'react';

export default function SegmentPicker({ companyName, segments = [], onConfirm, onCancel }) {
  const [selected, setSelected] = useState(segments.map(s => s.name)); // checked by default (Select All)

  const handleToggle = (name) => {
    if (selected.includes(name)) {
      setSelected(selected.filter(item => item !== name));
    } else {
      setSelected([...selected, name]);
    }
  };

  const handleToggleAll = () => {
    if (selected.length === segments.length) {
      setSelected([]);
    } else {
      setSelected(segments.map(s => s.name));
    }
  };

  const handleSubmit = () => {
    if (selected.length === 0) return;
    
    const isAllSelected = selected.length === segments.length;
    onConfirm({
      scope: isAllSelected ? 'full' : 'segment',
      selectedSegments: selected
    });
  };

  const isAll = selected.length === segments.length;

  return (
    <div style={styles.overlay} className="animate-fade-in">
      <div style={styles.modal} className="glass-panel animate-slide-up">
        <div style={styles.header}>
          <h3 style={styles.title}>Define Research Scope</h3>
          <p style={styles.desc}>
            <strong>{companyName}</strong> is detected as a conglomerate. Choose specific business segments to analyze, or select all for consolidated research.
          </p>
        </div>

        <div style={styles.content}>
          {/* Select All Checkbox */}
          <div 
            style={{ 
              ...styles.optionRow, 
              borderBottom: '1px solid var(--border-subtle)',
              paddingBottom: '14px',
              marginBottom: '14px' 
            }}
            onClick={handleToggleAll}
          >
            <input 
              type="checkbox" 
              checked={isAll}
              onChange={() => {}} // toggled via row click
              style={styles.checkbox}
            />
            <div style={styles.optionDetails}>
              <span style={{ ...styles.optionName, fontWeight: 700 }}>Select All / Consolidated</span>
              <span style={styles.optionIndustry}>Pillar analysis at full corporate conglomerate scale</span>
            </div>
          </div>

          {/* Individual Segments */}
          <div style={styles.list}>
            {segments.map((seg, idx) => {
              const isChecked = selected.includes(seg.name);
              return (
                <div 
                  key={idx} 
                  style={styles.optionRow} 
                  onClick={() => handleToggle(seg.name)}
                >
                  <input 
                    type="checkbox" 
                    checked={isChecked}
                    onChange={() => {}} // toggled via row click
                    style={styles.checkbox}
                  />
                  <div style={styles.optionDetails}>
                    <div style={styles.nameRow}>
                      <span style={styles.optionName}>{seg.name}</span>
                      <span className="badge badge-purple" style={styles.industryTag}>{seg.industry}</span>
                    </div>
                    <span style={styles.optionDesc}>{seg.description}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Chips View */}
        <div style={styles.chipsContainer}>
          <span style={styles.chipsLabel}>Selected Scope:</span>
          <div style={styles.chips}>
            {isAll ? (
              <span className="badge badge-green">Full Conglomerate</span>
            ) : selected.length === 0 ? (
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-red)' }}>Select at least 1 segment</span>
            ) : (
              selected.map(name => (
                <span key={name} className="badge badge-blue" style={styles.chip}>
                  {name}
                </span>
              ))
            )}
          </div>
        </div>

        <div style={styles.footer}>
          <button style={styles.cancelBtn} onClick={onCancel}>
            Back
          </button>
          <button 
            style={{
              ...styles.submitBtn,
              opacity: selected.length === 0 ? 0.5 : 1,
              cursor: selected.length === 0 ? 'not-allowed' : 'pointer'
            }}
            onClick={handleSubmit}
            disabled={selected.length === 0}
          >
            Begin Research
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
    maxWidth: '540px',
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
    lineHeight: '1.5',
  },
  content: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    maxHeight: '260px',
    overflowY: 'auto',
  },
  optionRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '8px',
    transition: 'background var(--transition-fast)',
    ':hover': {
      background: 'rgba(255,255,255,0.01)',
    }
  },
  checkbox: {
    marginTop: '4px',
    accentColor: 'var(--accent-purple)',
    width: '16px',
    height: '16px',
    cursor: 'pointer',
  },
  optionDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    flex: 1,
  },
  nameRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  optionName: {
    fontSize: '0.875rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  industryTag: {
    fontSize: '0.6rem',
    padding: '1px 6px',
  },
  optionIndustry: {
    fontSize: '0.725rem',
    color: 'var(--text-muted)',
  },
  optionDesc: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  },
  chipsContainer: {
    padding: '0 24px 16px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  chipsLabel: {
    fontSize: '0.725rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    letterSpacing: '0.05em',
  },
  chips: {
    display: 'flex',
    gap: '6px',
    flexWrap: 'wrap',
  },
  chip: {
    fontSize: '0.675rem',
    padding: '2px 8px',
  },
  footer: {
    padding: '16px 24px',
    borderTop: '1px solid var(--border-subtle)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  },
  submitBtn: {
    backgroundColor: 'var(--accent-purple)',
    border: 'none',
    borderRadius: '8px',
    color: 'var(--text-primary)',
    padding: '10px 20px',
    fontSize: '0.825rem',
    fontWeight: 600,
    boxShadow: 'var(--shadow-glow)',
    transition: 'opacity var(--transition-fast), transform var(--transition-fast)',
    ':hover': {
      transform: 'translateY(-1px)',
    }
  }
};
