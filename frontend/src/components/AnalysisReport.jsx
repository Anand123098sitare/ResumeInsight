import ScoreRing from './ScoreRing';

export default function AnalysisReport({ result, onReset }) {
  const matched = result.matchedKeywords || [];
  const missing = result.missingKeywords || [];

  const scoreColor = result.score >= 75 ? 'var(--green)'
                   : result.score >= 50 ? 'var(--yellow)'
                   : 'var(--red)';

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={styles.header}>
        <button className="btn-ghost" onClick={onReset} style={{ marginBottom: 20 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          New Analysis
        </button>
        <h2 style={styles.heading}>Analysis Report</h2>
        <p style={styles.sub}>{result.jobTitle || 'General Position'}</p>
      </div>

      {/* Score Hero */}
      <div className="card" style={{ ...styles.scoreCard, borderColor: `${scoreColor}22` }}>
        <div style={styles.scoreInner}>
          <ScoreRing score={result.score} size={130} strokeWidth={10} />
          <div style={styles.scoreMeta}>
            <div style={{ ...styles.gradeBadge, background: `${scoreColor}18`, color: scoreColor, border: `1px solid ${scoreColor}33` }}>
              {result.grade}
            </div>
            <p style={styles.scoreDesc}>
              {result.score >= 75
                ? '🎯 Excellent alignment with the job description. You are a strong candidate!'
                : result.score >= 50
                  ? '✅ Good match. A few targeted improvements will strengthen your application.'
                  : '⚠️ Moderate fit. Consider tailoring your resume more closely to this role.'}
            </p>
            <div style={styles.statsRow}>
              <div style={styles.stat}>
                <span style={{ ...styles.statNum, color: 'var(--green)' }}>{matched.length}</span>
                <span style={styles.statLabel}>Keywords Matched</span>
              </div>
              <div style={styles.statDivider} />
              <div style={styles.stat}>
                <span style={{ ...styles.statNum, color: 'var(--red)' }}>{missing.length}</span>
                <span style={styles.statLabel}>Keywords Missing</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.twoCol}>
        {/* Matched Keywords */}
        <div className="card">
          <p style={styles.sectionTitle}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Matched Keywords
          </p>
          {matched.length > 0
            ? <div style={styles.chips}>
                {matched.map(k => <span key={k} className="chip-green">{k}</span>)}
              </div>
            : <p style={styles.empty}>No keywords matched.</p>
          }
        </div>

        {/* Missing Keywords */}
        <div className="card">
          <p style={styles.sectionTitle}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            Missing Keywords
          </p>
          {missing.length > 0
            ? <div style={styles.chips}>
                {missing.map(k => <span key={k} className="chip-red">{k}</span>)}
              </div>
            : <p style={styles.empty}>No critical keywords missing!</p>
          }
        </div>
      </div>

      {/* Suggestions */}
      <div className="card" style={{ marginTop: 16 }}>
        <p style={styles.sectionTitle}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          Recommendations
        </p>
        <div style={styles.suggestions}>
          {result.suggestions.split('\n').map((line, i) => (
            line.trim()
              ? <p key={i} style={{
                  color: line.startsWith('  •') ? 'var(--text-secondary)' : 'var(--text-primary)',
                  fontWeight: line.startsWith('  •') ? 400 : 600,
                  fontSize: line.startsWith('  •') ? 13 : 14,
                  marginBottom: 4,
                }}>{line}</p>
              : <div key={i} style={{ height: 8 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  header:    { marginBottom: 24 },
  heading:   { fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)' },
  sub:       { fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 },
  scoreCard: { marginBottom: 16, background: 'var(--bg-card)' },
  scoreInner:{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap' },
  scoreMeta: { flex: 1, minWidth: 200 },
  gradeBadge:{ display: 'inline-flex', padding: '5px 14px', borderRadius: 99, fontSize: 13, fontWeight: 600, marginBottom: 12 },
  scoreDesc: { fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 },
  statsRow:  { display: 'flex', alignItems: 'center', gap: 20 },
  stat:      { display: 'flex', flexDirection: 'column', gap: 2 },
  statNum:   { fontSize: 28, fontWeight: 800, lineHeight: 1 },
  statLabel: { fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' },
  statDivider:{ width: 1, height: 36, background: 'var(--border)' },
  twoCol:    { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
  sectionTitle:{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 },
  chips:     { display: 'flex', flexWrap: 'wrap', gap: 6 },
  empty:     { fontSize: 13, color: 'var(--text-muted)', fontStyle: 'italic' },
  suggestions:{ display: 'flex', flexDirection: 'column', gap: 0 },
};