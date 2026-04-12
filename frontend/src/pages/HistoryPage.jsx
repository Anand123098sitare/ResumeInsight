import { useEffect, useState } from 'react';
import { getReports } from '../services/api';
import Navbar from '../components/Navbar';
import ScoreRing from '../components/ScoreRing';

export default function HistoryPage({ onLogout }) {
  const [reports, setReports]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    getReports()
      .then(({ data }) => setReports(data))
      .catch(() => setError('Failed to load history. Make sure the backend is running.'))
      .finally(() => setLoading(false));
  }, []);

  const toggleExpand = (id) => setExpanded(prev => prev === id ? null : id);

  const formatDate = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  const scoreColor = (s) =>
    s >= 75 ? 'var(--green)' : s >= 50 ? 'var(--yellow)' : 'var(--red)';

  return (
    <div style={styles.page}>
      <Navbar onLogout={onLogout} />
      <main style={styles.main}>
        <div className="fade-in">
          <h2 style={styles.heading}>Analysis History</h2>
          <p style={styles.sub}>All your past resume analyses</p>

          {loading && (
            <div style={styles.center}>
              <span className="spinner" style={{ width: 28, height: 28, borderWidth: 3 }} />
              <p style={{ color: 'var(--text-secondary)', marginTop: 12 }}>Loading your reports…</p>
            </div>
          )}

          {error && <div className="msg-error" style={{ marginTop: 20 }}>{error}</div>}

          {!loading && !error && reports.length === 0 && (
            <div className="card" style={styles.empty}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.2">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>No analyses yet</p>
              <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Upload your first resume to get started!</p>
            </div>
          )}

          <div style={styles.list}>
            {reports.map((r, idx) => {
              const matched = r.matchedKeywords ? r.matchedKeywords.split(', ').filter(Boolean) : [];
              const missing = r.missingKeywords ? r.missingKeywords.split(', ').filter(Boolean) : [];
              const isOpen  = expanded === r.id;

              return (
                <div
                  key={r.id}
                  className="card"
                  style={{ ...styles.reportCard, animationDelay: `${idx * 60}ms` }}
                >
                  {/* Card header */}
                  <div style={styles.cardTop} onClick={() => toggleExpand(r.id)}>
                    <div style={styles.cardLeft}>
                      <div style={{
                        ...styles.scoreBadge,
                        background: `${scoreColor(r.score)}18`,
                        color: scoreColor(r.score),
                        border: `1px solid ${scoreColor(r.score)}30`,
                      }}>
                        {r.score}
                      </div>
                      <div>
                        <p style={styles.cardTitle}>{r.jobTitle || 'Untitled'}</p>
                        <p style={styles.cardDate}>{formatDate(r.analyzedAt)}</p>
                      </div>
                    </div>
                    <div style={styles.cardRight}>
                      <span className="chip-green" style={{ fontSize: 11 }}>{matched.length} matched</span>
                      <span className="chip-red"   style={{ fontSize: 11 }}>{missing.length} missing</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2"
                           style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </div>
                  </div>

                  {/* Expanded detail */}
                  {isOpen && (
                    <div style={styles.detail} className="fade-in">
                      <div className="divider" />
                      <div style={styles.detailGrid}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                          <ScoreRing score={r.score} size={110} strokeWidth={8} />
                        </div>
                        <div>
                          <p className="label" style={{ marginBottom: 8 }}>Matched Keywords</p>
                          <div style={styles.chips}>
                            {matched.length > 0
                              ? matched.map(k => <span key={k} className="chip-green">{k}</span>)
                              : <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>None</span>}
                          </div>
                          <p className="label" style={{ marginTop: 16, marginBottom: 8 }}>Missing Keywords</p>
                          <div style={styles.chips}>
                            {missing.length > 0
                              ? missing.map(k => <span key={k} className="chip-red">{k}</span>)
                              : <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>None</span>}
                          </div>
                        </div>
                      </div>
                      {r.suggestions && (
                        <>
                          <div className="divider" />
                          <p className="label">Recommendations</p>
                          <pre style={styles.suggestions}>{r.suggestions}</pre>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

const styles = {
  page:    { minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' },
  main:    { flex: 1, maxWidth: 900, width: '100%', margin: '0 auto', padding: '40px 24px' },
  heading: { fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' },
  sub:     { fontSize: 14, color: 'var(--text-secondary)', marginTop: 6, marginBottom: 28 },
  center:  { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '60px 0' },
  empty:   { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '60px 24px', textAlign: 'center' },
  list:    { display: 'flex', flexDirection: 'column', gap: 12 },
  reportCard: { cursor: 'default', animation: 'fadeIn 0.4s ease forwards', opacity: 0 },
  cardTop:    { display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', gap: 16, flexWrap: 'wrap' },
  cardLeft:   { display: 'flex', alignItems: 'center', gap: 16 },
  cardRight:  { display: 'flex', alignItems: 'center', gap: 8 },
  scoreBadge: { width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800, flexShrink: 0 },
  cardTitle:  { fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 },
  cardDate:   { fontSize: 12, color: 'var(--text-muted)' },
  detail:     { marginTop: 16 },
  detailGrid: { display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 32 },
  chips:      { display: 'flex', flexWrap: 'wrap', gap: 6 },
  suggestions:{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: 13, lineHeight: 1.8, color: 'var(--text-secondary)', margin: 0 },
};
