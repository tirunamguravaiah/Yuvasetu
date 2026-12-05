import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Bookmark, MapPin, Briefcase, IndianRupee, CheckCircle2 } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import Button from '../components/Button';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';

export default function JobDetailsPage() {
  const { id } = useParams();
  const { allJobs, savedItems, toggleSaveItem, applications, applyToOpportunity, currentUser } = useApp();
  const [applyOpen, setApplyOpen] = useState(false);
  const [note, setNote] = useState('');

  const job = allJobs.find((j) => j.id === id);

  if (!job) {
    return (
      <PublicLayout>
        <div className="container section">
          <EmptyState
            title="Job listing not found"
            description="This sample job ID does not exist or was removed from local demo state."
            actionLabel="Back to Jobs"
            onAction={() => window.history.back()}
          />
        </div>
      </PublicLayout>
    );
  }

  const isSaved = savedItems.includes(job.id);
  const hasApplied = applications.some((a) => a.itemId === job.id);

  const handleConfirmApply = (e) => {
    e.preventDefault();
    applyToOpportunity({
      itemId: job.id,
      type: 'job',
      title: job.title,
      organization: job.company,
      note
    });
    setApplyOpen(false);
    setNote('');
  };

  return (
    <PublicLayout>
      <section className="section-sm">
        <div className="container" style={{ maxWidth: 920 }}>
          <Link to="/jobs" className="btn btn-ghost btn-sm" style={{ marginBottom: '1rem' }}>
            <ArrowLeft size={16} /> Back to Jobs
          </Link>

          <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
            <div className="flex-between" style={{ flexWrap: 'wrap', alignItems: 'flex-start', gap: '1rem' }}>
              <div>
                <span className="demo-banner" style={{ marginBottom: '0.6rem' }}>Sample Job Listing • Frontend Demo</span>
                <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', margin: '0.25rem 0' }}>{job.title}</h1>
                <div style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  {job.company}
                </div>
              </div>

              <div className="flex-wrap">
                <Button variant="secondary" onClick={() => toggleSaveItem(job.id, job.title)}>
                  <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                  {isSaved ? 'Saved' : 'Save Job'}
                </Button>
                <Button disabled={hasApplied} onClick={() => setApplyOpen(true)}>
                  {hasApplied ? (
                    <>
                      <CheckCircle2 size={16} /> Applied (Demo)
                    </>
                  ) : (
                    'Apply Now (Demo)'
                  )}
                </Button>
              </div>
            </div>

            <div className="flex-wrap" style={{ marginTop: '1.25rem', gap: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={16} style={{ color: 'var(--accent-teal)' }} /> {job.location}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Briefcase size={16} style={{ color: 'var(--accent-purple)' }} /> {job.experience} • {job.workType}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <IndianRupee size={16} style={{ color: 'var(--accent-emerald)' }} /> {job.salaryDisplay}
              </span>
            </div>

            <div className="flex-wrap" style={{ marginTop: '1.25rem' }}>
              {job.skills.map((skill) => (
                <span key={skill} className="badge badge-purple">{skill}</span>
              ))}
            </div>
          </div>

          <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <h3>Role Overview</h3>
              <p style={{ margin: 0 }}>{job.description}</p>
            </div>

            {job.responsibilities?.length > 0 && (
              <div>
                <h3>Key Responsibilities</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingLeft: '1rem', listStyle: 'disc', color: 'var(--text-secondary)' }}>
                  {job.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {job.requirements?.length > 0 && (
              <div>
                <h3>Requirements</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingLeft: '1rem', listStyle: 'disc', color: 'var(--text-secondary)' }}>
                  {job.requirements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <Modal isOpen={applyOpen} onClose={() => setApplyOpen(false)} title="Submit Demo Application">
        <form onSubmit={handleConfirmApply} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Applying as <strong>{currentUser?.name}</strong> ({currentUser?.email}) for <strong>{job.title}</strong>.
            This action saves a demo record in your browser's localStorage.
          </p>
          <FormInput
            as="textarea"
            rows={3}
            label="Short Cover Note (Optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Highlight relevant skills or portfolio projects..."
          />
          <div className="flex-between">
            <Button variant="ghost" onClick={() => setApplyOpen(false)}>Cancel</Button>
            <Button type="submit">Confirm Demo Application</Button>
          </div>
        </form>
      </Modal>
    </PublicLayout>
  );
}
