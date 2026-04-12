import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar({ onLogout }) {
  const navigate  = useNavigate();
  const location  = useLocation();
  const user      = JSON.parse(localStorage.getItem('hiresense_user') || '{}');
  const initials  = user.name ? user.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() : 'U';

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Logo */}
        <div style={styles.logoWrap} onClick={() => navigate('/')} role="button" tabIndex={0}>
          <div style={styles.logoIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                    stroke="url(#navlg)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="navlg" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6c8eff"/>
                  <stop offset="1" stopColor="#a78bfa"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span style={styles.logoText} className="gradient-text">HireSense</span>
        </div>

        {/* Nav links */}
        <div style={styles.links}>
          <button
            style={{ ...styles.navLink, ...(isActive('/') ? styles.navLinkActive : {}) }}
            onClick={() => navigate('/')}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            Analyze
          </button>
          <button
            style={{ ...styles.navLink, ...(isActive('/history') ? styles.navLinkActive : {}) }}
            onClick={() => navigate('/history')}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            History
          </button>
        </div>

        {/* User + Logout */}
        <div style={styles.right}>
          <div style={styles.avatar}>{initials}</div>
          <span style={styles.userName}>{user.name || 'User'}</span>
          <button className="btn-ghost" onClick={onLogout} style={{ padding: '7px 14px', fontSize: 12 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
            </svg>
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: 'rgba(22, 27, 39, 0.85)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--border)',
    position: 'sticky', top: 0, zIndex: 100,
  },
  inner: {
    maxWidth: 1200, margin: '0 auto', padding: '0 24px',
    display: 'flex', alignItems: 'center', height: 60, gap: 8,
  },
  logoWrap: {
    display: 'flex', alignItems: 'center', gap: 9, cursor: 'pointer',
    marginRight: 32,
  },
  logoIcon: {
    width: 34, height: 34, borderRadius: 9,
    background: 'linear-gradient(135deg, rgba(108,142,255,0.15), rgba(167,139,250,0.15))',
    border: '1px solid rgba(108,142,255,0.2)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  logoText: { fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em' },
  links: { display: 'flex', alignItems: 'center', gap: 4, flex: 1 },
  navLink: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '7px 14px', borderRadius: 8, border: 'none',
    background: 'transparent', color: 'var(--text-secondary)',
    fontSize: 13, fontWeight: 500, fontFamily: 'inherit',
    cursor: 'pointer', transition: 'var(--transition)',
  },
  navLinkActive: {
    background: 'rgba(108,142,255,0.1)',
    color: 'var(--accent)',
  },
  right: { display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' },
  avatar: {
    width: 32, height: 32, borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0,
  },
  userName: { fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 },
};
