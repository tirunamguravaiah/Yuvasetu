import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Bookmark, MapPin, Calendar, IndianRupee, CheckCircle2 } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import Button from '../components/Button';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { formatDateReadable } from '../utils/helpers';

export default function InternshipDetailsPage() {
  const { id } = useParams();
  const { internships, savedItems, toggleSaveItem, applications, applyToOpportunity, currentUser } = useApp();
  const [applyOpen, setApplyOpen] = useState(false);
  const [note, setNote] = useState('');

  const item = internships.find((i) => i.id === id);

  if (!item) {
    return (
      <PublicLayout>
        <div className="container section">
          <EmptyState title="Internship not found" actionLabel="Back to Internships" onAction={() => window.history.back()} />
        </div>
      </PublicLayout>
    );
  }

  const isSaved = savedItems.includes(item.id);
  const hasApplied = applications.some((a) => a.itemId === item.id);

  const handleApply = (e) => {
    e.preventDefault();
    applyToOpportunity({
      itemId: item.id,
      type: 'internship',
      title: item.title,
      organization: item.company,
      note
    });
    setApplyOpen(false);
    setNote('');
  };

  return (
    <PublicLayout>
      <section className="section-sm">
        <div className="container" style={{ maxWidth: 920 }}>
          <Link to="/internships" className="btn btn-ghost btn-sm" style={{ marginBottom: '1rem' }}>
            <ArrowLeft size={16} /> Back to Internships
          </Link>

          <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
            <div className="flex-between" style={{ flexWrap: 'wrap', alignItems: 'flex-start', gap: '1rem' }}>
              <div>
                <span className="demo-banner" style={{ marginBottom: '0.6rem' }}>Sample Internship • Demo</span>
                <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', margin: '0.25rem 0' }}>{item.title}</h1>
                <div style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{item.company}</div>
              </div>
              <div className="flex-wrap">
                <Button variant="secondary" onClick={() => toggleSaveItem(item.id, item.title)}>
                  <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                  {isSaved ? 'Saved' : 'Save'}
                </Button>
                <Button disabled={hasApplied} onClick={() => setApplyOpen(true)}>
                  {hasApplied ? <><CheckCircle2 size={16} /> Applied (Demo)</> : 'Apply Now (Demo)'}
                </Button>
              </div>
            </div>

            <div className="flex-wrap" style={{ marginTop: '1.25rem', gap: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={16} style={{ color: 'var(--accent-teal)' }} /> {item.location} ({item.workType})
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={16} style={{ color: 'var(--accent-purple)' }} /> {item.duration} • Apply by {formatDateReadable(item.deadline)}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <IndianRupee size={16} style={{ color: 'var(--accent-emerald)' }} /> {item.stipend}
              </span>
            </div>

            <div className="flex-wrap" style={{ marginTop: '1.25rem' }}>
              {item.skills.map((s) => <span key={s} className="badge badge-teal">{s}</span>)}
            </div>
          </div>

          <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3>Internship Description</h3>
              <p style={{ margin: 0 }}>{item.description}</p>
            </div>
            <div>
              <h3>Perks & Learning Outcomes</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingLeft: '1rem', listStyle: 'disc', color: 'var(--text-secondary)' }}>
                {item.perks.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Modal isOpen={applyOpen} onClose={() => setApplyOpen(false)} title="Apply for Internship (Demo)">
        <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Submitting demo application as <strong>{currentUser?.name}</strong>.
          </p>
          <FormInput
            as="textarea"
            rows={3}
            label="Why are you interested? (Optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Share your college, skills, or project links..."
          />
          <div className="flex-between">
            <Button variant="ghost" onClick={() => setApplyOpen(false)}>Cancel</Button>
            <Button type="submit">Submit Demo Application</Button>
          </div>
        </form>
      </Modal>
    </PublicLayout>
  );
}
