import { Link } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import StatCard from '../components/StatCard';
import JobCard from '../components/JobCard';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function JobSeekerDashboard() {
  const { currentUser, allJobs, applications, savedItems, addToast } = useApp();

  return (
    <DashboardLayout
      title={`Job seeker overview · ${currentUser?.name}`}
      subtitle={currentUser?.headline}
      badge="Job seeker dashboard · Demo"
      actions={
        <Link to="/jobs">
          <Button size="sm">Browse all jobs</Button>
        </Link>
      }
    >
      <div className="grid grid-4" style={{ marginBottom: '28px' }}>
        <StatCard label="Matching jobs" value={allJobs.length} hint="Sample listings" />
        <StatCard label="Applied" value={applications.length} hint="Tracked locally" />
        <StatCard label="Saved jobs" value={savedItems.length} hint="Bookmarks" />
        <StatCard label="Resume status" value="Ready" hint="Demo PDF attached" />
      </div>

      <div className="grid grid-2" style={{ marginBottom: '28px' }}>
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Profile and resume summary</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{currentUser?.bio}</p>
          <div className="flex-wrap" style={{ marginBottom: '16px' }}>
            {(currentUser?.skills || []).map((s) => <span key={s} className="badge">{s}</span>)}
          </div>
          <div className="flex-between" style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)' }}>
            <span style={{ fontSize: '13px' }}>{currentUser?.resumeName || 'Candidate_Demo_Resume.pdf'}</span>
            <Button size="sm" variant="secondary" onClick={() => addToast('Demo resume preview verified locally', 'info')}>
              Verify demo CV
            </Button>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>Application tracking</h3>
            <Link to="/applications" style={{ color: 'var(--accent)', fontSize: '13px' }}>Full tracker</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {applications.slice(0, 3).map((app) => (
              <div key={app.id} style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)' }}>
                <div className="flex-between">
                  <span style={{ fontSize: '14px', fontWeight: 500 }}>{app.title}</span>
                  <span className="badge badge-teal">{app.status}</span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{app.organization}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>Recommended jobs</h2>
      <div className="grid grid-2">
        {allJobs.slice(0, 4).map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </DashboardLayout>
  );
}
