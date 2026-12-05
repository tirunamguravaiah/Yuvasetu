import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import StatCard from '../components/StatCard';
import InternshipCard from '../components/InternshipCard';
import JobCard from '../components/JobCard';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { mockSkills } from '../data/mockSkills';

export default function StudentDashboard() {
  const { currentUser, internships, allJobs, savedItems, applications, enrolledSkills } = useApp();
  const completion = currentUser?.profileCompletion || 85;

  return (
    <DashboardLayout
      title={`Student overview · ${currentUser?.name}`}
      subtitle={currentUser?.headline}
      badge="Student dashboard · Demo"
      actions={
        <Link to="/profile/edit">
          <Button variant="secondary" size="sm">Edit profile</Button>
        </Link>
      }
    >
      {/* Profile Completion */}
      <div className="glass-card" style={{ padding: '20px', marginBottom: '20px' }}>
        <div className="flex-between" style={{ marginBottom: '8px' }}>
          <span style={{ fontWeight: 500, fontSize: '14px' }}>Profile completion</span>
          <span className="tabular-nums" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)' }}>{completion}%</span>
        </div>
        <div style={{ height: 6, borderRadius: 99, background: 'var(--bg-secondary)', overflow: 'hidden' }}>
          <div style={{ width: `${completion}%`, height: '100%', background: 'var(--accent)' }} />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-4" style={{ marginBottom: '28px' }}>
        <StatCard label="Applications" value={applications.length} hint="Demo submissions" />
        <StatCard label="Saved items" value={savedItems.length} hint="Bookmarked locally" />
        <StatCard label="Enrolled skills" value={enrolledSkills.length} hint="Active tracks" />
        <StatCard label="Open internships" value={internships.length} hint="Sample listings" />
      </div>

      {/* Recommended Internships */}
      <div style={{ marginBottom: '28px' }}>
        <div className="flex-between" style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', margin: 0 }}>Recommended internships</h2>
          <Link to="/internships" style={{ color: 'var(--accent)', fontSize: '13px', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            View all <ArrowRight size={14} strokeWidth={1.6} />
          </Link>
        </div>
        <div className="grid grid-2">
          {internships.slice(0, 2).map((item) => (
            <InternshipCard key={item.id} internship={item} />
          ))}
        </div>
      </div>

      {/* Recommended Jobs */}
      <div style={{ marginBottom: '28px' }}>
        <div className="flex-between" style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', margin: 0 }}>Entry-level jobs</h2>
          <Link to="/jobs" style={{ color: 'var(--accent)', fontSize: '13px', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            Explore jobs <ArrowRight size={14} strokeWidth={1.6} />
          </Link>
        </div>
        <div className="grid grid-2">
          {allJobs.slice(0, 2).map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>

      {/* Skill Development & Application History */}
      <div className="grid grid-2">
        <div className="glass-card" style={{ padding: '20px' }}>
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>Skill development</h3>
            <Link to="/skills" style={{ color: 'var(--accent)', fontSize: '13px' }}>Browse tracks</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {mockSkills.slice(0, 3).map((sk) => (
              <div key={sk.id} style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)' }}>
                <div className="flex-between">
                  <span style={{ fontSize: '14px', fontWeight: 500 }}>{sk.title}</span>
                  <span className={`badge ${enrolledSkills.includes(sk.id) ? 'badge-teal' : ''}`}>
                    {enrolledSkills.includes(sk.id) ? 'Enrolled' : sk.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>Recent application history</h3>
            <Link to="/applications" style={{ color: 'var(--accent)', fontSize: '13px' }}>View all</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {applications.slice(0, 4).map((app) => (
              <div key={app.id} style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)' }}>
                <div className="flex-between">
                  <span style={{ fontSize: '14px', fontWeight: 500 }}>{app.title}</span>
                  <span className="badge badge-purple">{app.status}</span>
                </div>
                <div className="tabular-nums" style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {app.organization} · {app.appliedAt}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
