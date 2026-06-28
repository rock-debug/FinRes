'use client';

import { useEffect, useState } from 'react';

export default function ScoreGauge({ score, size = 120, strokeWidth = 10 }) {
  const [offset, setOffset] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  const displayScore = score !== undefined ? parseFloat(score).toFixed(1) : 'N/A';
  const numericScore = parseFloat(score) || 0;

  // Determine color based on score
  let color = 'var(--text-muted)';
  let glowClass = '';
  if (score !== undefined) {
    if (numericScore >= 8.0) {
      color = 'var(--accent-green)';
      glowClass = 'glow-green';
    } else if (numericScore >= 6.5) {
      color = 'var(--accent-green)';
      glowClass = 'glow-green';
    } else if (numericScore >= 5.0) {
      color = 'var(--accent-amber)';
      glowClass = 'glow-amber';
    } else {
      color = 'var(--accent-red)';
      glowClass = 'glow-red';
    }
  }

  useEffect(() => {
    // Animate the stroke dashoffset
    const progressOffset = circumference - (numericScore / 10) * circumference;
    const timer = setTimeout(() => {
      setOffset(progressOffset);
    }, 100);
    return () => clearTimeout(timer);
  }, [numericScore, circumference]);

  return (
    <div style={{ ...styles.container, width: size, height: size }} className={`animate-fade-in`}>
      <svg width={size} height={size} style={styles.svg}>
        {/* Track circle */}
        <circle
          stroke="rgba(255,255,255,0.03)"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeWidth={strokeWidth}
        />
        {/* Animated fill circle */}
        <circle
          stroke={color}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: 'rotate(-90deg)',
            transformOrigin: '50% 50%',
          }}
        />
      </svg>
      {/* Center score display */}
      <div style={styles.content}>
        <span style={styles.scoreText}>{displayScore}</span>
        <span style={styles.maxText}>/10</span>
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  content: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'center',
  },
  scoreText: {
    fontFamily: 'var(--font-mono)',
    fontSize: '2rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  maxText: {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    fontWeight: 500,
    marginLeft: '2px',
  }
};
