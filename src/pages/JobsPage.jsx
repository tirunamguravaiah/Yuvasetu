import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import JobCard from '../components/JobCard';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';

const ITEMS_PER_PAGE = 4;

export default function JobsPage() {
  const { allJobs } = useApp();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [location, setLocation] = useState(searchParams.get('loc') || '');
  const [sortBy, setSortBy] = useState('recent');
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    category: 'All',
    experience: 'All',
    workType: 'All',
    salary: 'All'
  });

  useEffect(() => {
    setPage(1);
  }, [query, location, filters, sortBy]);

  const filterGroups = [
    { key: 'category', label: 'Category', options: ['All', 'Engineering', 'Design', 'Data & Analytics', 'Marketing', 'Business & Sales'] },
    { key: 'experience', label: 'Experience', options: ['All', '0-2 Years', '1-3 Years', '2-4 Years', '2-5 Years'] },
    { key: 'workType', label: 'Work Type', options: ['All', 'Remote', 'Hybrid', 'On-site'] },
    { key: 'salary', label: 'Min Salary (LPA)', options: ['All', '6+ LPA', '8+ LPA', '10+ LPA'] }
  ];

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    const loc = location.trim().toLowerCase();

    let list = allJobs.filter((job) => {
      const matchesQ =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q));
      const matchesLoc = !loc || job.location.toLowerCase().includes(loc);
      const matchesCat = filters.category === 'All' || job.category === filters.category;
      const matchesExp = filters.experience === 'All' || job.experience === filters.experience;
      const matchesType = filters.workType === 'All' || job.workType === filters.workType;
      const minSal =
        filters.salary === '6+ LPA'
          ? 6
          : filters.salary === '8+ LPA'
            ? 8
            : filters.salary === '10+ LPA'
              ? 10
              : 0;
      const matchesSal = (job.salaryLPA || 0) >= minSal;

      return matchesQ && matchesLoc && matchesCat && matchesExp && matchesType && matchesSal;
    });

    if (sortBy === 'salary-desc') {
      list = [...list].sort((a, b) => (b.salaryLPA || 0) - (a.salaryLPA || 0));
    } else if (sortBy === 'recent') {
      list = [...list].sort((a, b) => (a.postedDaysAgo ?? 0) - (b.postedDaysAgo ?? 0));
    }

    return list;
  }, [allJobs, query, location, filters, sortBy]);

  const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE);
  const paginatedJobs = filteredJobs.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const resetAll = () => {
    setQuery('');
    setLocation('');
    setFilters({ category: 'All', experience: 'All', workType: 'All', salary: 'All' });
    setSortBy('recent');
  };

  return (
    <PublicLayout>
      <div className="page-header">
        <div className="container">
          <span className="demo-banner" style={{ marginBottom: '0.75rem' }}>Sample Job Listings (Demo Data)</span>
          <h1 className="page-title">Explore Jobs Across India</h1>
          <p className="page-subtitle">
            Search by role, skills, or city. Bookmark favorites and test demo applications stored in your browser.
          </p>
          <div style={{ marginTop: '1.5rem' }}>
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              location={location}
              onLocationChange={setLocation}
              queryPlaceholder="Search title or skill (e.g. React, Figma, SQL)..."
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
              onChange={(key, val) => setFilters((prev) => ({ ...prev, [key]: val }))}
              onReset={resetAll}
            />

            <div>
              <div className="flex-between" style={{ marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Showing <strong>{filteredJobs.length}</strong> sample job{filteredJobs.length === 1 ? '' : 's'}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <label htmlFor="job-sort" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Sort:</label>
                  <select
                    id="job-sort"
                    className="form-control"
                    style={{ width: 'auto', padding: '0.45rem 0.75rem' }}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="recent">Most Recent</option>
                    <option value="salary-desc">Highest Salary</option>
                  </select>
                </div>
              </div>

              {paginatedJobs.length === 0 ? (
                <EmptyState
                  title="No matching sample jobs"
                  description="Try clearing your filters or searching a broader skill like React or Python."
                  actionLabel="Reset All Filters"
                  onAction={resetAll}
                />
              ) : (
                <>
                  <div className="grid grid-2">
                    {paginatedJobs.map((job) => (
                      <JobCard key={job.id} job={job} />
                    ))}
                  </div>
                  <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .jobs-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PublicLayout>
  );
}
