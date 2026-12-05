import { useState, useMemo, useEffect } from 'react';
import PublicLayout from '../layouts/PublicLayout';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import InternshipCard from '../components/InternshipCard';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';

const ITEMS_PER_PAGE = 4;

export default function InternshipsPage() {
  const { internships } = useApp();
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ category: 'All', workType: 'All', duration: 'All' });

  useEffect(() => {
    setPage(1);
  }, [query, location, filters]);

  const filterGroups = [
    { key: 'category', label: 'Domain', options: ['All', 'Web Development', 'Design', 'Data & AI', 'Marketing', 'Cloud & Security', 'Operations'] },
    { key: 'workType', label: 'Work Mode', options: ['All', 'Remote', 'Hybrid', 'On-site'] },
    { key: 'duration', label: 'Duration', options: ['All', '2 Months', '3 Months', '4 Months', '6 Months'] }
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const loc = location.trim().toLowerCase();
    return internships.filter((item) => {
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.skills.some((s) => s.toLowerCase().includes(q));
      const matchLoc = !loc || item.location.toLowerCase().includes(loc);
      const matchCat = filters.category === 'All' || item.category === filters.category;
      const matchType = filters.workType === 'All' || item.workType === filters.workType;
      const matchDur = filters.duration === 'All' || item.duration === filters.duration;
      return matchQ && matchLoc && matchCat && matchType && matchDur;
    });
  }, [internships, query, location, filters]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const resetAll = () => {
    setQuery('');
    setLocation('');
    setFilters({ category: 'All', workType: 'All', duration: 'All' });
  };

  return (
    <PublicLayout>
      <div className="page-header">
        <div className="container">
          <span className="demo-banner" style={{ marginBottom: '0.75rem' }}>Sample Student Internships (Demo)</span>
          <h1 className="page-title">Internships for Students & Freshers</h1>
          <p className="page-subtitle">Gain hands-on experience with curated sample internships across tech, design, data, and growth.</p>
          <div style={{ marginTop: '1.5rem' }}>
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              location={location}
              onLocationChange={setLocation}
              queryPlaceholder="Search internship role or skill..."
              locationPlaceholder="City or Remote"
            />
          </div>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="jobs-layout" style={{ display: 'grid', gridTemplateColumns: '270px minmax(0, 1fr)', gap: '1.5rem', alignItems: 'start' }}>
            <FilterPanel
              groups={filterGroups}
              values={filters}
              onChange={(k, v) => setFilters((prev) => ({ ...prev, [k]: v }))}
              onReset={resetAll}
            />
            <div>
              <div style={{ marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Showing <strong>{filtered.length}</strong> sample internship{filtered.length === 1 ? '' : 's'}
              </div>
              {paginated.length === 0 ? (
                <EmptyState actionLabel="Reset Filters" onAction={resetAll} />
              ) : (
                <>
                  <div className="grid grid-2">
                    {paginated.map((item) => (
                      <InternshipCard key={item.id} internship={item} />
                    ))}
                  </div>
                  <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <style>{`@media (max-width: 900px) { .jobs-layout { grid-template-columns: 1fr !important; } }`}</style>
    </PublicLayout>
  );
}
