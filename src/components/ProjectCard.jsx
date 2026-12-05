import { Link } from 'react-router-dom';
import { Bookmark, Clock, IndianRupee, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDateReadable } from '../utils/helpers';
import Button from './Button';

export default function ProjectCard({ project }) {
  const { savedItems, toggleSaveItem } = useApp();
  const isSaved = savedItems.includes(project.id);

  return (
    <article
      className="glass-card glass-card-hover"
      style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}
    >
      <div className="flex-between" style={{ alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>
            {project.category} · Sample
          </div>
          <h3 style={{ margin: '0 0 4px', fontSize: '17px', fontWeight: 600 }}>
            <Link to={`/freelance/${project.id}`}>{project.title}</Link>
          </h3>
          <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Client: {project.client}
          </div>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => toggleSaveItem(project.id, project.title)}
          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark project'}
          style={{ color: isSaved ? 'var(--accent)' : 'var(--text-muted)' }}
        >
          <Bookmark size={16} strokeWidth={1.6} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex-wrap" style={{ fontSize: '13px', color: 'var(--text-secondary)', gap: '12px' }}>
        <span className="tabular-nums" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 500, color: 'var(--text-primary)' }}>
          <IndianRupee size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {project.budget}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Clock size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {project.duration}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Layers size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {project.experienceLevel}
        </span>
      </div>

      <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
        {project.description}
      </p>

      <div className="flex-wrap">
        {project.skills.map((skill) => (
          <span key={skill} className="badge">
            {skill}
          </span>
        ))}
      </div>

      <div className="flex-between" style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
        <span className="tabular-nums" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          Due {formatDateReadable(project.deadline)}
        </span>
        <Link to={`/freelance/${project.id}`}>
          <Button variant="secondary" size="sm">Submit proposal</Button>
        </Link>
      </div>
    </article>
  );
}
