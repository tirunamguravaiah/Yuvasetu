import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Users, Building2 } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import SearchBar from '../components/SearchBar';
import JobCard from '../components/JobCard';
import InternshipCard from '../components/InternshipCard';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import { mockCompanies } from '../data/mockExtras';
import { useApp } from '../context/AppContext';

export default function CompaniesPage() {
  const { slug } = useParams();
  const { allJobs, internships } = useApp();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mockCompanies.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.headquarters.toLowerCase().includes(q)
    );
  }, [query]);

  if (slug) {
    const company = mockCompanies.find((c) => c.slug === slug);
    if (!company) {
      return (
        <PublicLayout>
          <div className="container section">
            <EmptyState title="Company not found" actionLabel="All companies" onAction={() => window.history.back()} />
          </div>
        </PublicLayout>
      );
    }

    const companyJobs = allJobs.filter((j) => j.company === company.name);
    const companyInternships = internships.filter((i) => i.company === company.name);

    return (
      <PublicLayout>
        <section className="section-sm">
          <div className="container">
            <Link to="/companies" className="btn btn-ghost btn-sm" style={{ marginBottom: '16px' }}>
              <ArrowLeft size={16} strokeWidth={1.6} /> Back to companies
            </Link>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '28px' }}>
              <div className="demo-banner" style={{ marginBottom: '12px' }}>
                <span className="status-dot" /> Sample company profile
              </div>
              <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>{company.name}</h1>
              <div className="flex-wrap" style={{ gap: '16px', fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Building2 size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {company.industry}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {company.headquarters}
                </span>
                <span className="tabular-nums" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Users size={15} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {company.size}
                </span>
              </div>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{company.about}</p>
            </div>

            {companyJobs.length > 0 && (
              <div style={{ marginBottom: '28px' }}>
                <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Sample jobs ({companyJobs.length})</h2>
                <div className="grid grid-2">
                  {companyJobs.map((job) => <JobCard key={job.id} job={job} />)}
                </div>
              </div>
            )}

            {companyInternships.length > 0 && (
              <div>
                <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Sample internships ({companyInternships.length})</h2>
                <div className="grid grid-2">
                  {companyInternships.map((item) => <InternshipCard key={item.id} internship={item} />)}
                </div>
              </div>
            )}
          </div>
        </section>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="page-header">
        <div className="container">
          <div className="demo-banner" style={{ marginBottom: '12px' }}>
            <span className="status-dot" /> Sample company directory
          </div>
          <h1 className="page-title">Partner companies (sample)</h1>
          <p className="page-subtitle">Browse sample Indian startups and view their open jobs and internships.</p>
          <div style={{ marginTop: '24px' }}>
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              showLocation={false}
              queryPlaceholder="Search company, industry, or city"
            />
          </div>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          {filtered.length === 0 ? (
            <EmptyState actionLabel="Clear search" onAction={() => setQuery('')} />
          ) : (
            <div className="grid grid-3">
              {filtered.map((c) => {
                const openCount =
                  allJobs.filter((j) => j.company === c.name).length +
                  internships.filter((i) => i.company === c.name).length;
                return (
                  <article key={c.slug} className="glass-card glass-card-hover" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <span className="badge" style={{ alignSelf: 'flex-start' }}>{c.industry}</span>
                    <h3 style={{ margin: 0, fontSize: '17px' }}>{c.name}</h3>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{c.headquarters}</div>
                    <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>{c.about}</p>
                    <div className="flex-between" style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
                      <span className="tabular-nums" style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                        {openCount} open role{openCount === 1 ? '' : 's'}
                      </span>
                      <Link to={`/companies/${c.slug}`}>
                        <Button variant="secondary" size="sm">View company</Button>
                      </Link>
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
