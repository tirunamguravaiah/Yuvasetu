import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import Button from '../components/Button';

export default function NotFoundPage() {
  return (
    <PublicLayout>
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: 480 }}>
          <Compass size={32} strokeWidth={1.6} style={{ color: 'var(--text-muted)', margin: '0 auto 12px' }} />
          <div className="tabular-nums" style={{ fontSize: '56px', fontWeight: 600, lineHeight: 1, color: 'var(--text-primary)' }}>
            404
          </div>
          <h1 style={{ marginTop: '8px', fontSize: '24px' }}>Page not found</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            The route you visited does not exist in this YuvaSetu frontend demo.
          </p>
          <div className="flex-center" style={{ flexWrap: 'wrap' }}>
            <Link to="/">
              <Button>
                <Home size={16} strokeWidth={1.6} /> Back to home
              </Button>
            </Link>
            <Link to="/jobs">
              <Button variant="secondary">Browse jobs</Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
