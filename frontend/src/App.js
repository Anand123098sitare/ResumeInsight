import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import HistoryPage from './pages/HistoryPage';
import { login, register } from './services/api';
import './index.css';

/* ─── Auth Page ─── */
function AuthPage({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    setLoading(true);
    try {
      if (isLogin) {
        const { data } = await login({ email: form.email, password: form.password });
        localStorage.setItem('hiresense_token', data.token);
        localStorage.setItem('hiresense_user', JSON.stringify({ name: data.name, email: data.email }));
        onAuth();
      } else {
        await register(form);
        setSuccess('Account created! Please sign in.');
        setIsLogin(true);
        setForm({ name: '', email: '', password: '' });
      }
    } catch {
      setError(isLogin ? 'Invalid email or password.' : 'Registration failed. Email may already be in use.');
    } finally {
      setLoading(false);
    }
  };

  const toggle = () => { setIsLogin(!isLogin); setError(''); setSuccess(''); };

  return (
    <div style={styles.authBg}>
      {/* Background blobs */}
      <div style={styles.blob1} />
      <div style={styles.blob2} />

      <div style={styles.authCard} className="fade-in">
        {/* Logo */}
        <div style={styles.logoWrap}>
          <div style={styles.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                    stroke="url(#lg)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="lg" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6c8eff"/>
                  <stop offset="1" stopColor="#a78bfa"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span style={styles.logoText} className="gradient-text">HireSense</span>
        </div>

        <p style={styles.tagline}>AI-Powered Resume Analyzer</p>
        <h2 style={styles.authTitle}>{isLogin ? 'Welcome back' : 'Create your account'}</h2>

        <form onSubmit={handleSubmit} style={{ marginTop: 24 }}>
          {!isLogin && (
            <div style={styles.fieldGroup}>
              <label className="label">Full Name</label>
              <input className="input" placeholder="John Doe" value={form.name}
                     onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
          )}
          <div style={styles.fieldGroup}>
            <label className="label">Email Address</label>
            <input className="input" type="email" placeholder="you@example.com"
                   value={form.email}
                   onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div style={styles.fieldGroup}>
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••"
                   value={form.password}
                   onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>

          {error   && <div className="msg-error"   style={{ marginBottom: 14 }}>{error}</div>}
          {success && <div className="msg-success" style={{ marginBottom: 14 }}>{success}</div>}

          <button className="btn-primary" type="submit" disabled={loading}
                  style={{ width: '100%', marginTop: 4, padding: '13px 24px' }}>
            {loading ? <><span className="spinner" /> Processing…</> : (isLogin ? 'Sign in' : 'Create account')}
          </button>
        </form>

        <p style={styles.toggleText}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <span style={styles.toggleLink} onClick={toggle}>
            {isLogin ? 'Register' : 'Sign in'}
          </span>
        </p>
      </div>
    </div>
  );
}

/* ─── Root App ─── */
export default function App() {
  const [authed, setAuthed] = useState(!!localStorage.getItem('hiresense_token'));

  const handleLogout = () => {
    localStorage.removeItem('hiresense_token');
    localStorage.removeItem('hiresense_user');
    setAuthed(false);
  };

  if (!authed) return <AuthPage onAuth={() => setAuthed(true)} />;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"         element={<DashboardPage onLogout={handleLogout} />} />
        <Route path="/history"  element={<HistoryPage   onLogout={handleLogout} />} />
        <Route path="*"         element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

/* ─── Styles ─── */
const styles = {
  authBg: {
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'var(--bg)', position: 'relative', overflow: 'hidden', padding: 16,
  },
  blob1: {
    position: 'absolute', top: '-20%', right: '-10%', width: 500, height: 500,
    background: 'radial-gradient(circle, rgba(108,142,255,0.15) 0%, transparent 70%)',
    borderRadius: '50%', pointerEvents: 'none',
  },
  blob2: {
    position: 'absolute', bottom: '-15%', left: '-10%', width: 400, height: 400,
    background: 'radial-gradient(circle, rgba(167,139,250,0.12) 0%, transparent 70%)',
    borderRadius: '50%', pointerEvents: 'none',
  },
  authCard: {
    background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20,
    padding: '40px 36px', width: '100%', maxWidth: 420, position: 'relative', zIndex: 1,
    boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
  },
  logoWrap: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 },
  logoIcon: {
    width: 40, height: 40, background: 'linear-gradient(135deg, rgba(108,142,255,0.15), rgba(167,139,250,0.15))',
    borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: '1px solid rgba(108,142,255,0.2)',
  },
  logoText: { fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' },
  tagline:  { fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, letterSpacing: '0.04em' },
  authTitle:{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' },
  fieldGroup: { marginBottom: 16 },
  toggleText: { textAlign: 'center', fontSize: 13, color: 'var(--text-secondary)', marginTop: 20 },
  toggleLink: { color: 'var(--accent)', cursor: 'pointer', fontWeight: 500 },
};