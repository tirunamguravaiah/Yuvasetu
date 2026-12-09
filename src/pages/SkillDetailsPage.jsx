import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, Layers } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { mockSkills } from '../data/mockSkills';
import { getSkillSyllabus } from '../data/mockExtras';
import { useApp } from '../context/AppContext';

export default function SkillDetailsPage() {
  const { id } = useParams();
  const { enrolledSkills, toggleEnrollSkill, skillProgress, toggleSkillModule } = useApp();

  const skill = mockSkills.find((s) => s.id === id);

  if (!skill) {
    return (
      <PublicLayout>
        <div className="container section">
          <EmptyState title="Skill track not found" actionLabel="Back to skills" onAction={() => window.history.back()} />
        </div>
      </PublicLayout>
    );
  }

  const isEnrolled = enrolledSkills.includes(skill.id);
  const syllabus = getSkillSyllabus(skill);
  const completed = skillProgress[skill.id] || [];
  const pct = Math.round((completed.length / syllabus.length) * 100);

  return (
    <PublicLayout>
      <section className="section-sm">
        <div className="container" style={{ maxWidth: 880 }}>
          <Link to="/skills" className="btn btn-ghost btn-sm" style={{ marginBottom: '16px' }}>
            <ArrowLeft size={16} strokeWidth={1.6} /> Back to skills
          </Link>

          <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
            <div className="flex-between" style={{ flexWrap: 'wrap', alignItems: 'flex-start', gap: '16px' }}>
              <div>
                <span className="badge" style={{ marginBottom: '8px' }}>{skill.category} · {skill.level}</span>
                <h1 style={{ fontSize: '26px', margin: '4px 0 8px' }}>{skill.title}</h1>
                <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: 620 }}>{skill.description}</p>
              </div>
              <Button
                variant={isEnrolled ? 'secondary' : 'primary'}
                onClick={() => toggleEnrollSkill(skill.id, skill.title)}
              >
                {isEnrolled ? <><CheckCircle2 size={16} strokeWidth={1.6} /> Enrolled</> : 'Enroll in track'}
              </Button>
            </div>

            <div className="flex-wrap tabular-nums" style={{ marginTop: '16px', gap: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {skill.duration}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Layers size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {skill.modules} modules
              </span>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '24px' }}>
            <div className="flex-between" style={{ marginBottom: '12px' }}>
              <h3 style={{ margin: 0, fontSize: '17px' }}>Track syllabus checklist (demo)</h3>
              <span className="tabular-nums" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)' }}>
                {completed.length}/{syllabus.length} ({pct}%)
              </span>
            </div>
            <div style={{ height: 6, borderRadius: 99, background: 'var(--bg-secondary)', overflow: 'hidden', marginBottom: '20px' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {syllabus.map((topic, idx) => {
                const done = completed.includes(idx);
                return (
                  <label
                    key={topic}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-subtle)',
                      cursor: 'pointer'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleSkillModule(skill.id, idx)}
                      style={{ accentColor: 'var(--accent)', width: 16, height: 16 }}
                    />
                    <span style={{ fontSize: '14px', color: done ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: done ? 'line-through' : 'none' }}>
                      {idx + 1}. {topic}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
