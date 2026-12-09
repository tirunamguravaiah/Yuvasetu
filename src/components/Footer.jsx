import { Link } from 'react-router-dom';
import { Globe, Mail, Share2 } from 'lucide-react';
import { BrandMark } from './Navbar';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid grid-4" style={{ gap: '32px', marginBottom: '36px' }}>
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: '12px' }}>
              <BrandMark />
              <span>YuvaSetu</span>
            </Link>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Connect your skills. Build your future. An Indian career and opportunity platform demo built with React and Vite.
            </p>
            <span className="demo-banner">
              <span className="status-dot" /> Frontend demo · Sample data
            </span>
          </div>

          <div>
            <h4 style={{ fontSize: '14px', marginBottom: '12px' }}>Opportunities</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              <li><Link to="/jobs">Browse jobs</Link></li>
              <li><Link to="/internships">Internships</Link></li>
              <li><Link to="/freelance">Freelance projects</Link></li>
              <li><Link to="/skills">Skills and learning</Link></li>
              <li><Link to="/companies">Companies</Link></li>
              <li><Link to="/events">Campus events</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '14px', marginBottom: '12px' }}>Platform and dashboards</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              <li><Link to="/dashboard/student">Student dashboard</Link></li>
              <li><Link to="/dashboard/job-seeker">Job seeker dashboard</Link></li>
              <li><Link to="/dashboard/freelancer">Freelancer dashboard</Link></li>
              <li><Link to="/dashboard/employer">Employer dashboard</Link></li>
              <li><Link to="/dashboard/admin">Admin demo</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '14px', marginBottom: '12px' }}>Company and support</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              <li><Link to="/about">About YuvaSetu</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact us</Link></li>
              <li><Link to="/login">Demo login</Link></li>
            </ul>
            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
              <Link to="/about" className="btn btn-secondary btn-sm" aria-label="Website">
                <Globe size={15} strokeWidth={1.6} />
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-sm" aria-label="Email">
                <Mail size={15} strokeWidth={1.6} />
              </Link>
              <Link to="/services" className="btn btn-secondary btn-sm" aria-label="Share">
                <Share2 size={15} strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>

        <div
          className="flex-between"
          style={{
            paddingTop: '20px',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '13px',
            color: 'var(--text-muted)',
            flexWrap: 'wrap'
          }}
        >
          <span>© {new Date().getFullYear()} YuvaSetu Frontend Demo</span>
          <span>No backend or live vacancies · LocalStorage persistence</span>
        </div>
      </div>
    </footer>
  );
}
