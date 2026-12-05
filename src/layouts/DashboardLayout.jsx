import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout({ title, subtitle, badge = 'Demo Workspace', actions, children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="dashboard-shell">
        <Sidebar />
        <main className="dashboard-main">
          <div className="flex-between" style={{ flexWrap: 'wrap', marginBottom: '1.75rem', gap: '1rem' }}>
            <div>
              <span className="demo-banner" style={{ marginBottom: '0.5rem' }}>
                {badge}
              </span>
              <h1 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', margin: '0.25rem 0' }}>{title}</h1>
              {subtitle && <p style={{ margin: 0, color: 'var(--text-muted)' }}>{subtitle}</p>}
            </div>
            {actions && <div className="flex-wrap">{actions}</div>}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
