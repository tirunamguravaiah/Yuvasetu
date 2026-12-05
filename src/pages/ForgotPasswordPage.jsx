import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, CheckCircle2 } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { validateEmail } from '../utils/helpers';
import { useApp } from '../context/AppContext';

export default function ForgotPasswordPage() {
  const { addToast } = useApp();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setSent(true);
    addToast('Simulated password reset UI triggered', 'info');
  };

  return (
    <PublicLayout>
      <section className="section">
        <div className="container" style={{ maxWidth: 440 }}>
          <div className="glass-card" style={{ padding: '32px' }}>
            <div style={{ marginBottom: '20px' }}>
              <div className="demo-banner" style={{ marginBottom: '12px' }}>
                <span className="status-dot" /> Frontend demo only
              </div>
              <h1 style={{ fontSize: '22px', margin: 0 }}>Reset demo password</h1>
            </div>

            {sent ? (
              <div>
                <CheckCircle2 size={28} strokeWidth={1.6} style={{ color: 'var(--status-success)', marginBottom: '12px' }} />
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                  Demo confirmation: If this were connected to a backend, a reset link would be sent to <strong>{email}</strong>.
                </p>
                <Link to="/login">
                  <Button style={{ width: '100%' }}>Return to demo login</Button>
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} noValidate>
                <FormInput
                  label="Registered demo email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  error={error}
                />
                <Button type="submit" style={{ width: '100%' }}>
                  <KeyRound size={16} strokeWidth={1.6} /> Simulate reset link
                </Button>
                <Link to="/login" style={{ textAlign: 'center', fontSize: '13px', color: 'var(--accent)' }}>
                  Back to login
                </Link>
              </form>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
