import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { validateEmail } from '../utils/helpers';

const roleRoutes = {
  student: '/dashboard/student',
  'job-seeker': '/dashboard/job-seeker',
  freelancer: '/dashboard/freelancer',
  employer: '/dashboard/employer',
  admin: '/dashboard/admin'
};

export default function LoginPage() {
  const { demoLogin, switchDemoRole } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;

  const [email, setEmail] = useState('ananya.demo@yuvasetu.in');
  const [password, setPassword] = useState('demo1234');
  const [role, setRole] = useState('student');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!validateEmail(email)) nextErrors.email = 'Please enter a valid email address';
    if (password.length < 6) nextErrors.password = 'Demo password must be at least 6 characters';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    demoLogin({ email, role });
    navigate(from || roleRoutes[role] || '/dashboard/student');
  };

  const quickSwitch = (r) => {
    switchDemoRole(r);
    navigate(roleRoutes[r]);
  };

  return (
    <PublicLayout>
      <section className="section">
        <div className="container" style={{ maxWidth: 460 }}>
          <div className="glass-card" style={{ padding: '32px' }}>
            <div style={{ marginBottom: '24px' }}>
              <div className="demo-banner" style={{ marginBottom: '12px' }}>
                <span className="status-dot" /> Frontend demo · No real authentication
              </div>
              <h1 style={{ fontSize: '24px', marginBottom: '4px' }}>Sign in to YuvaSetu</h1>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>
                Client-side validation and localStorage role switching.
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} noValidate>
              <FormInput
                label="Email address"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
              <FormInput
                label="Password (demo)"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
              />
              <FormInput
                as="select"
                label="Demo role"
                name="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="student">Student</option>
                <option value="job-seeker">Job Seeker</option>
                <option value="freelancer">Freelancer</option>
                <option value="employer">Employer</option>
                <option value="admin">Admin (Demo)</option>
              </FormInput>

              <div className="flex-between" style={{ fontSize: '13px' }}>
                <Link to="/forgot-password" style={{ color: 'var(--text-secondary)' }}>
                  Forgot password
                </Link>
                <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 500 }}>
                  Create demo account
                </Link>
              </div>

              <Button type="submit" size="lg" style={{ width: '100%' }}>
                <LogIn size={16} strokeWidth={1.6} /> Enter demo workspace
              </Button>
            </form>

            <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                Quick role switch
              </div>
              <div className="flex-wrap" style={{ gap: '8px' }}>
                <Button variant="secondary" size="sm" onClick={() => quickSwitch('student')}>Student</Button>
                <Button variant="secondary" size="sm" onClick={() => quickSwitch('job-seeker')}>Job Seeker</Button>
                <Button variant="secondary" size="sm" onClick={() => quickSwitch('freelancer')}>Freelancer</Button>
                <Button variant="secondary" size="sm" onClick={() => quickSwitch('employer')}>Employer</Button>
                <Button variant="secondary" size="sm" onClick={() => quickSwitch('admin')}>Admin</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
