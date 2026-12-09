import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Bell, Bookmark, LayoutDashboard } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Button from './Button';

const roleDashboardMap = {
  student: '/dashboard/student',
  'job-seeker': '/dashboard/job-seeker',
  freelancer: '/dashboard/freelancer',
  employer: '/dashboard/employer',
  admin: '/dashboard/admin'
};

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M2 12V10C2 6.68629 4.68629 4 8 4C11.3137 4 14 6.68629 14 10V12"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="8" cy="11" r="1.5" fill="currentColor" />
      </svg>
    </span>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser, isDemoSignedIn, unreadCount, savedItems } = useApp();
  const navigate = useNavigate();

  const dashboardPath = roleDashboardMap[currentUser?.role] || '/dashboard/student';

  const navItems = [
    { to: '/jobs', label: 'Jobs' },
    { to: '/internships', label: 'Internships' },
    { to: '/freelance', label: 'Freelance' },
    { to: '/skills', label: 'Skills' },
    { to: '/companies', label: 'Companies' },
    { to: '/events', label: 'Events' },
    { to: '/services', label: 'Services' }
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
          <BrandMark />
          <span>YuvaSetu</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/saved" className="btn btn-ghost btn-sm tabular-nums" aria-label="Saved opportunities">
            <Bookmark size={16} strokeWidth={1.6} />
            <span>{savedItems.length}</span>
          </Link>
          <Link to="/notifications" className="btn btn-ghost btn-sm tabular-nums" aria-label="Notifications">
            <Bell size={16} strokeWidth={1.6} />
            {unreadCount > 0 && <span className="tabular-nums" style={{ fontSize: 12, color: 'var(--accent)' }}>{unreadCount}</span>}
          </Link>

          {isDemoSignedIn ? (
            <Button size="sm" onClick={() => navigate(dashboardPath)}>
              <LayoutDashboard size={15} strokeWidth={1.6} />
              {currentUser.roleLabel} hub
            </Button>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Demo login
              </Link>
              <Link to="/register">
                <Button size="sm">Get started</Button>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
        </button>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <hr style={{ borderColor: 'var(--border-subtle)', width: '100%', margin: '8px 0' }} />
          <NavLink to="/saved" className="nav-link" onClick={() => setMobileOpen(false)}>
            Saved ({savedItems.length})
          </NavLink>
          <NavLink to="/notifications" className="nav-link" onClick={() => setMobileOpen(false)}>
            Notifications ({unreadCount} unread)
          </NavLink>
          <NavLink to={dashboardPath} className="nav-link" onClick={() => setMobileOpen(false)}>
            Dashboard ({currentUser?.roleLabel})
          </NavLink>
          <NavLink to="/login" className="nav-link" onClick={() => setMobileOpen(false)}>
            Demo login or switch role
          </NavLink>
        </div>
      </div>
    </header>
  );
}
