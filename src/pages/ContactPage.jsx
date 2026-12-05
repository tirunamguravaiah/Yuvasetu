import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { validateEmail } from '../utils/helpers';

export default function ContactPage() {
  const { addToast } = useApp();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name';
    if (!validateEmail(form.email)) nextErrors.email = 'Please enter a valid email address';
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject';
    if (form.message.trim().length < 10) nextErrors.message = 'Message must be at least 10 characters';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    addToast('Demo inquiry recorded locally', 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <PublicLayout>
      <div className="page-header">
        <div className="container">
          <div className="demo-banner" style={{ marginBottom: '12px' }}>
            <span className="status-dot" /> Frontend demo contact form
          </div>
          <h1 className="page-title">Contact YuvaSetu</h1>
          <p className="page-subtitle">Send a simulated inquiry to test client-side validation and UI states.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3>Reach out (sample details)</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                These contact details are placeholder demo values for the YuvaSetu frontend showcase.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px', fontSize: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Mail size={16} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} />
                  <span>hello.demo@yuvasetu.in</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Phone size={16} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} />
                  <span className="tabular-nums">+91 20 0000 0000 (Demo)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MapPin size={16} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} />
                  <span>Bengaluru and Pune, India (Sample Hub)</span>
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <CheckCircle2 size={32} strokeWidth={1.6} style={{ color: 'var(--status-success)', margin: '0 auto 12px' }} />
                  <h3>Demo message submitted</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                    Your message was validated locally without sending external requests.
                  </p>
                  <Button variant="secondary" onClick={() => setSubmitted(false)}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} noValidate>
                  <FormInput
                    label="Full name"
                    name="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    error={errors.name}
                  />
                  <FormInput
                    label="Email address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    error={errors.email}
                  />
                  <FormInput
                    label="Subject"
                    name="subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Partnership, feedback, or support"
                    error={errors.subject}
                  />
                  <FormInput
                    as="textarea"
                    rows={4}
                    label="Message"
                    name="message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message"
                    error={errors.message}
                  />
                  <Button type="submit">
                    <Send size={16} strokeWidth={1.6} /> Send demo message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
