import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { validateEmail } from '../utils/helpers';

export default function RegisterPage() {
  const { demoLogin } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Full name is required';
    if (!validateEmail(form.email)) nextErrors.email = 'Enter a valid email address';
    if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    demoLogin({ name: `${form.name.trim()} (Demo)`, email: form.email, role: form.role });
    navigate(`/dashboard/${form.role}`);
  };

  return (
    <PublicLayout>
      <section className="section">
        <div className="container" style={{ maxWidth: 460 }}>
          <div className="glass-card" style={{ padding: '32px' }}>
            <div style={{ marginBottom: '24px' }}>
              <div className="demo-banner" style={{ marginBottom: '12px' }}>
                <span className="status-dot" /> Frontend registration demo · LocalStorage
              </div>
              <h1 style={{ fontSize: '24px', marginBottom: '4px' }}>Create demo profile</h1>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>
                No server account is created. Data stays in your browser.
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} noValidate>
              <FormInput
                label="Full name"
                name="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Aarav Patel"
                error={errors.name}
              />
              <FormInput
                label="Email address"
                name="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="aarav@example.com"
                error={errors.email}
              />
              <FormInput
                label="Password (demo)"
                name="password"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Minimum 6 characters"
                error={errors.password}
              />
              <FormInput
                as="select"
                label="Select your role"
                name="role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="student">Student</option>
                <option value="job-seeker">Job Seeker</option>
                <option value="freelancer">Freelancer</option>
                <option value="employer">Employer</option>
              </FormInput>

              <Button type="submit" size="lg" style={{ width: '100%' }}>
                <UserPlus size={16} strokeWidth={1.6} /> Create demo account
              </Button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '20px', marginBottom: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
              Already exploring? <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 500 }}>Sign in</Link>
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
