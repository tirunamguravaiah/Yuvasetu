import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Bookmark, IndianRupee, Clock, Layers, CheckCircle2, Send } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import Button from '../components/Button';
import FormInput from '../components/FormInput';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { formatDateReadable } from '../utils/helpers';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { projects, savedItems, toggleSaveItem, applications, applyToOpportunity } = useApp();

  const project = projects.find((p) => p.id === id);
  const [bid, setBid] = useState('');
  const [timeline, setTimeline] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [errors, setErrors] = useState({});

  if (!project) {
    return (
      <PublicLayout>
        <div className="container section">
          <EmptyState title="Project not found" actionLabel="Back to Freelance" onAction={() => window.history.back()} />
        </div>
      </PublicLayout>
    );
  }

  const isSaved = savedItems.includes(project.id);
  const hasApplied = applications.some((a) => a.itemId === project.id);

  const handleProposalSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!bid.trim()) nextErrors.bid = 'Enter your proposed quote (e.g. ₹25,000).';
    if (!timeline.trim()) nextErrors.timeline = 'Enter estimated delivery timeline.';
    if (coverLetter.trim().length < 15) nextErrors.coverLetter = 'Proposal pitch must be at least 15 characters.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    applyToOpportunity({
      itemId: project.id,
      type: 'freelance',
      title: project.title,
      organization: project.client,
      note: `Quote: ${bid} | Timeline: ${timeline} — ${coverLetter}`
    });
    setBid('');
    setTimeline('');
    setCoverLetter('');
  };

  return (
    <PublicLayout>
      <section className="section-sm">
        <div className="container" style={{ maxWidth: 960 }}>
          <Link to="/freelance" className="btn btn-ghost btn-sm" style={{ marginBottom: '1rem' }}>
            <ArrowLeft size={16} /> Back to Freelance Projects
          </Link>

          <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
            <div className="flex-between" style={{ flexWrap: 'wrap', alignItems: 'flex-start', gap: '1rem' }}>
              <div>
                <span className="demo-banner" style={{ marginBottom: '0.6rem' }}>Sample Freelance Brief • Demo</span>
                <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', margin: '0.25rem 0' }}>{project.title}</h1>
                <div style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Client: {project.client}</div>
              </div>
              <Button variant="secondary" onClick={() => toggleSaveItem(project.id, project.title)}>
                <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                {isSaved ? 'Saved' : 'Save Project'}
              </Button>
            </div>

            <div className="flex-wrap" style={{ marginTop: '1.25rem', gap: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <IndianRupee size={16} style={{ color: 'var(--accent-emerald)' }} /> Budget: {project.budget}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Clock size={16} style={{ color: 'var(--accent-purple)' }} /> {project.duration} (Deadline: {formatDateReadable(project.deadline)})
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Layers size={16} style={{ color: 'var(--accent-teal)' }} /> {project.experienceLevel}
              </span>
            </div>

            <div className="flex-wrap" style={{ marginTop: '1.25rem' }}>
              {project.skills.map((s) => <span key={s} className="badge badge-amber">{s}</span>)}
            </div>
          </div>

          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h3>Project Description</h3>
                <p style={{ margin: 0 }}>{project.description}</p>
              </div>
              <div>
                <h3>Expected Deliverables</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingLeft: '1rem', listStyle: 'disc', color: 'var(--text-secondary)' }}>
                  {project.deliverables.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
              <div className="badge badge-teal" style={{ alignSelf: 'flex-start' }}>
                {project.portfolioHighlight}
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <h3>Submit Demo Proposal</h3>
              {hasApplied ? (
                <div style={{ padding: '1rem 0', display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#6ee7b7' }}>
                  <CheckCircle2 size={20} />
                  <span>Proposal already submitted for this demo project! Track it in Applications.</span>
                </div>
              ) : (
                <form onSubmit={handleProposalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} noValidate>
                  <FormInput
                    label="Proposed Quote (INR)"
                    name="bid"
                    value={bid}
                    onChange={(e) => setBid(e.target.value)}
                    placeholder="e.g. ₹38,000"
                    error={errors.bid}
                  />
                  <FormInput
                    label="Estimated Timeline"
                    name="timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder="e.g. 3 Weeks"
                    error={errors.timeline}
                  />
                  <FormInput
                    as="textarea"
                    rows={4}
                    label="Proposal Pitch"
                    name="coverLetter"
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    placeholder="Describe your approach and relevant portfolio work..."
                    error={errors.coverLetter}
                  />
                  <Button type="submit">
                    <Send size={15} /> Submit Demo Proposal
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
