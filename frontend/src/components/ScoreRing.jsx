import { useEffect, useRef, useState } from 'react';

/**
 * Animated SVG circular score ring.
 * Props: score (0–100), size (px), strokeWidth (px)
 */
export default function ScoreRing({ score = 0, size = 120, strokeWidth = 8 }) {
  const [displayed, setDisplayed] = useState(0);
  const raf = useRef(null);

  const radius      = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset      = circumference - (displayed / 100) * circumference;

  const color = score >= 75 ? 'var(--green)'
              : score >= 50 ? 'var(--yellow)'
              : 'var(--red)';

  const label = score >= 80 ? 'Strong Match'
              : score >= 60 ? 'Good Match'
              : score >= 40 ? 'Moderate'
              : 'Low Match';

  // Animate count-up
  useEffect(() => {
    let start = null;
    const duration = 900;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(ease * score));
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [score]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Track */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.05s linear', filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      {/* Centered text overlay */}
      <div style={{ marginTop: -(size + 8), height: size, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: size * 0.25, fontWeight: 800, color, lineHeight: 1 }}>{displayed}</span>
        <span style={{ fontSize: size * 0.095, color: 'var(--text-muted)', marginTop: 2 }}>/100</span>
      </div>
      <span style={{
        marginTop: size + 4,
        fontSize: 12, fontWeight: 600, letterSpacing: '0.04em',
        color, textTransform: 'uppercase',
      }}>
        {label}
      </span>
    </div>
  );
}
