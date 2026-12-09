import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Clock, Layers } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { mockSkills } from '../data/mockSkills';
import { useApp } from '../context/AppContext';

export default function SkillsPage() {
  const { enrolledSkills, toggleEnrollSkill } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Frontend Development', 'Design', 'Data & Analytics', 'Career & Freelance', 'Career Prep', 'Cloud & DevOps'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mockSkills.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.skillsCovered.some((s) => s.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [query, category]);

  return (
    <PublicLayout>
      <div className="page-header">
        <div className="container">
          <div className="demo-banner" style={{ marginBottom: '12px' }}>
            <span className="status-dot" /> Sample learning tracks
          </div>
          <h1 className="page-title">Skills and learning resources</h1>
          <p className="page-subtitle">
            Enroll in curated skill tracks to prepare for internships, jobs, and freelance projects.
          </p>
          <div style={{ marginTop: '24px' }}>
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              showLocation={false}
              queryPlaceholder="Search React, Figma, SQL, or Interviews"
            />
          </div>
          <div className="flex-wrap" style={{ marginTop: '16px' }}>
            {categories.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={category === cat ? 'primary' : 'secondary'}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          {filtered.length === 0 ? (
            <EmptyState actionLabel="Show all tracks" onAction={() => { setQuery(''); setCategory('All'); }} />
          ) : (
            <div className="grid grid-3">
              {filtered.map((track) => {
                const enrolled = enrolledSkills.includes(track.id);
                return (
                  <article key={track.id} className="glass-card glass-card-hover" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div className="flex-between">
                      <span className="badge">{track.category}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{track.level}</span>
                    </div>
                    <h3 style={{ margin: 0, fontSize: '17px' }}>{track.title}</h3>
                    <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>{track.description}</p>
                    <div className="flex-wrap tabular-nums" style={{ fontSize: '13px', color: 'var(--text-secondary)', gap: '12px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <Clock size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {track.duration}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <Layers size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {track.modules} modules
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <BookOpen size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {track.learners}
                      </span>
                    </div>
                    <div className="flex-wrap">
                      {track.skillsCovered.map((s) => <span key={s} className="badge">{s}</span>)}
                    </div>
                    <div className="flex-between" style={{ marginTop: 'auto', paddingTop: '8px', gap: '8px' }}>
                      <Link to={`/skills/${track.id}`} style={{ flex: 1 }}>
                        <Button variant="secondary" size="sm" style={{ width: '100%' }}>
                          Syllabus
                        </Button>
                      </Link>
                      <Button
                        variant={enrolled ? 'secondary' : 'primary'}
                        size="sm"
                        style={{ flex: 1 }}
                        onClick={() => toggleEnrollSkill(track.id, track.title)}
                      >
                        {enrolled ? <><CheckCircle2 size={15} strokeWidth={1.6} /> Enrolled</> : 'Enroll'}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
