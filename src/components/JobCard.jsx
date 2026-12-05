import { Link } from 'react-router-dom';
import { Bookmark, MapPin, Briefcase, IndianRupee } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Button from './Button';

export default function JobCard({ job }) {
  const { savedItems, toggleSaveItem } = useApp();
  const isSaved = savedItems.includes(job.id);

  return (
    <article
      className="glass-card glass-card-hover"
      style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}
    >
      <div className="flex-between" style={{ alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>
            {job.category} · Sample
          </div>
          <h3 style={{ margin: '0 0 4px', fontSize: '17px', fontWeight: 600 }}>
            <Link to={`/jobs/${job.id}`}>{job.title}</Link>
          </h3>
          <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            {job.company}
          </div>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => toggleSaveItem(job.id, job.title)}
          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark job'}
          style={{ color: isSaved ? 'var(--accent)' : 'var(--text-muted)' }}
        >
          <Bookmark size={16} strokeWidth={1.6} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex-wrap" style={{ fontSize: '13px', color: 'var(--text-secondary)', gap: '12px' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <MapPin size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {job.location}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Briefcase size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {job.experience} · {job.workType}
        </span>
        <span className="tabular-nums" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 500, color: 'var(--text-primary)' }}>
          <IndianRupee size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {job.salaryDisplay}
        </span>
      </div>

      <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
        {job.description}
      </p>

      <div className="flex-wrap">
        {job.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="badge">
            {skill}
          </span>
        ))}
      </div>

      <div className="flex-between" style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
        <span className="tabular-nums" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          {job.postedDaysAgo === 0 ? 'Posted today' : `${job.postedDaysAgo}d ago`}
        </span>
        <Link to={`/jobs/${job.id}`}>
          <Button variant="secondary" size="sm">View details</Button>
        </Link>
      </div>
    </article>
  );
}
