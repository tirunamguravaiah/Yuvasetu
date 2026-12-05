import { useState, useMemo } from 'react';
import { Award } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import ProjectCard from '../components/ProjectCard';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { demoRoleProfiles } from '../data/mockUsers';

export default function FreelancePage() {
  const { projects } = useApp();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ category: 'All', experienceLevel: 'All' });

  const filterGroups = [
    { key: 'category', label: 'Category', options: ['All', 'Frontend Development', 'UI/UX Design', 'Web & SEO', 'Branding & Content', 'Automation & Data'] },
    { key: 'experienceLevel', label: 'Experience level', options: ['All', 'Beginner-Friendly', 'Intermediate', 'Expert'] }
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.skills.some((s) => s.toLowerCase().includes(q));
      const matchCat = filters.category === 'All' || p.category === filters.category;
      const matchLvl = filters.experienceLevel === 'All' || p.experienceLevel === filters.experienceLevel;
      return matchQ && matchCat && matchLvl;
    });
  }, [projects, query, filters]);

  const resetAll = () => {
    setQuery('');
    setFilters({ category: 'All', experienceLevel: 'All' });
  };

  const samplePortfolio = demoRoleProfiles.freelancer.portfolioItems;

  return (
    <PublicLayout>
      <div className="page-header">
        <div className="container">
          <div className="demo-banner" style={{ marginBottom: '12px' }}>
            <span className="status-dot" /> Sample freelance projects
          </div>
          <h1 className="page-title">Freelance projects and gigs</h1>
          <p className="page-subtitle">Browse sample client deliverables, budgets in INR, and submit demo proposals.</p>
          <div style={{ marginTop: '24px' }}>
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              showLocation={false}
              queryPlaceholder="Search project title, client, or skill"
            />
          </div>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="jobs-layout" style={{ display: 'grid', gridTemplateColumns: '260px minmax(0, 1fr)', gap: '24px', alignItems: 'start' }}>
            <FilterPanel
              groups={filterGroups}
              values={filters}
              onChange={(k, v) => setFilters((prev) => ({ ...prev, [k]: v }))}
              onReset={resetAll}
            />

            <div>
              <div className="tabular-nums" style={{ marginBottom: '16px', color: 'var(--text-muted)', fontSize: '14px' }}>
                Showing <strong>{filtered.length}</strong> sample project{filtered.length === 1 ? '' : 's'}
              </div>
              {filtered.length === 0 ? (
                <EmptyState actionLabel="Reset filters" onAction={resetAll} />
              ) : (
                <div className="grid grid-2">
                  {filtered.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              )}

              {/* Portfolio Display */}
              <div className="glass-card" style={{ padding: '24px', marginTop: '32px' }}>
                <div className="flex-between" style={{ marginBottom: '16px', flexWrap: 'wrap' }}>
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                    <Award size={18} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> Featured freelancer portfolio
                  </h3>
                  <span className="badge">Sample showcase</span>
                </div>
                <div className="grid grid-2">
                  {samplePortfolio.map((item) => (
                    <div key={item.id} className="glass-card" style={{ padding: '16px', background: 'var(--bg-primary)' }}>
                      <span className="badge badge-teal" style={{ marginBottom: '8px' }}>{item.category}</span>
                      <h4 style={{ margin: '4px 0' }}>{item.title}</h4>
                      <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>{item.outcome}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <style>{`@media (max-width: 900px) { .jobs-layout { grid-template-columns: 1fr !important; } }`}</style>
    </PublicLayout>
  );
}
