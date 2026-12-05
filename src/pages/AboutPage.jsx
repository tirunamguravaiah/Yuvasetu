import { Link } from 'react-router-dom';
import { Target, Users, ShieldCheck } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import Button from '../components/Button';

export default function AboutPage() {
  return (
    <PublicLayout>
      <div className="page-header">
        <div className="container">
          <div className="demo-banner" style={{ marginBottom: '12px' }}>
            <span className="status-dot" /> About YuvaSetu · Frontend showcase
          </div>
          <h1 className="page-title">Empowering India's next generation of talent</h1>
          <p className="page-subtitle">
            YuvaSetu is an Indian career and opportunity platform demo connecting students, job seekers, freelancers, and employers.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            <div className="glass-card" style={{ padding: '24px' }}>
              <Target size={18} strokeWidth={1.6} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
              <h3>Our vision</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>
                Bridge campus learning and industry readiness across Tier-1, Tier-2, and Tier-3 cities in India.
              </p>
            </div>
            <div className="glass-card" style={{ padding: '24px' }}>
              <Users size={18} strokeWidth={1.6} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
              <h3>Multi-role ecosystem</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>
                Dedicated workflows for Students, Job Seekers, Freelancers, Employers, and Platform Moderators.
              </p>
            </div>
            <div className="glass-card" style={{ padding: '24px' }}>
              <ShieldCheck size={18} strokeWidth={1.6} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
              <h3>Transparent demo</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>
                This application is 100% frontend-only using local mock data and browser localStorage, ready for future API integration.
              </p>
            </div>
          </div>

          <div className="glass-card flex-between" style={{ padding: '24px', marginTop: '24px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h3 style={{ marginBottom: '4px' }}>Ready to test the platform</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>
                Jump into the interactive listings or switch demo roles.
              </p>
            </div>
            <div className="flex-wrap">
              <Link to="/jobs"><Button>Browse jobs</Button></Link>
              <Link to="/contact"><Button variant="secondary">Contact us</Button></Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
