import { Link } from 'react-router-dom';
import { Bookmark, MapPin, Calendar, IndianRupee } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Button from './Button';

export default function InternshipCard({ internship }) {
  const { savedItems, toggleSaveItem } = useApp();
  const isSaved = savedItems.includes(internship.id);

  return (
    <article
      className="glass-card glass-card-hover"
      style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}
    >
      <div className="flex-between" style={{ alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>
            {internship.workType} internship · Sample
          </div>
          <h3 style={{ margin: '0 0 4px', fontSize: '17px', fontWeight: 600 }}>
            <Link to={`/internships/${internship.id}`}>{internship.title}</Link>
          </h3>
          <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            {internship.company}
          </div>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => toggleSaveItem(internship.id, internship.title)}
          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark internship'}
          style={{ color: isSaved ? 'var(--accent)' : 'var(--text-muted)' }}
        >
          <Bookmark size={16} strokeWidth={1.6} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex-wrap" style={{ fontSize: '13px', color: 'var(--text-secondary)', gap: '12px' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <MapPin size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {internship.location}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Calendar size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {internship.duration}
        </span>
        <span className="tabular-nums" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 500, color: 'var(--text-primary)' }}>
          <IndianRupee size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {internship.stipend}
        </span>
      </div>

      <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
        {internship.description}
      </p>

      <div className="flex-wrap">
        {internship.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="badge">
            {skill}
          </span>
        ))}
      </div>

      <div className="flex-between" style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
        <span className="tabular-nums" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          {internship.openings} sample openings
        </span>
        <Link to={`/internships/${internship.id}`}>
          <Button variant="secondary" size="sm">View details</Button>
        </Link>
      </div>
    </article>
  );
}
