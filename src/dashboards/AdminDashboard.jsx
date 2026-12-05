import { useState, useMemo } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import StatCard from '../components/StatCard';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function AdminDashboard() {
  const { adminUsers, toggleAdminUserStatus, allJobs, internships, projects, moderatedIds, moderateOpportunity } = useApp();
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return adminUsers.filter((u) => {
      const matchQ = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.city.toLowerCase().includes(q);
      const matchRole = roleFilter === 'All' || u.role === roleFilter;
      return matchQ && matchRole;
    });
  }, [adminUsers, userSearch, roleFilter]);

  const moderationQueue = [
    ...allJobs.slice(0, 3).map((j) => ({ id: j.id, title: j.title, type: 'Job', org: j.company })),
    ...internships.slice(0, 2).map((i) => ({ id: i.id, title: i.title, type: 'Internship', org: i.company })),
    ...projects.slice(0, 2).map((p) => ({ id: p.id, title: p.title, type: 'Freelance', org: p.client }))
  ];

  return (
    <DashboardLayout
      title="Admin console (demo)"
      subtitle="Demonstrates user tables, opportunity moderation, and sample platform metrics"
      badge="Admin demo · Simulated controls"
    >
      <div className="grid grid-4" style={{ marginBottom: '28px' }}>
        <StatCard label="Demo users" value={adminUsers.length} hint="Sample accounts" />
        <StatCard label="Total listings" value={allJobs.length + internships.length + projects.length} hint="Jobs, internships, gigs" />
        <StatCard label="Moderated items" value={Object.keys(moderatedIds).length} hint="Session decisions" />
        <StatCard label="Platform health" value="99.9%" hint="Simulated metric" />
      </div>

      <div className="glass-card" style={{ padding: '24px', marginBottom: '28px' }}>
        <div className="flex-between" style={{ flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <h3 style={{ margin: 0, fontSize: '16px' }}>Demo user management</h3>
          <div className="flex-wrap">
            <input
              type="text"
              className="form-control"
              style={{ width: 220, padding: '6px 12px' }}
              placeholder="Search name, email, or city"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
            />
            <select
              className="form-control"
              style={{ width: 'auto', padding: '6px 12px' }}
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="All">All roles</option>
              <option value="Student">Student</option>
              <option value="Job Seeker">Job Seeker</option>
              <option value="Freelancer">Freelancer</option>
              <option value="Employer">Employer</option>
            </select>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>City</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td><strong>{u.name}</strong></td>
                  <td>{u.email}</td>
                  <td><span className="badge">{u.role}</span></td>
                  <td>{u.city}</td>
                  <td>
                    <span className={`badge ${u.status.includes('Suspended') ? 'badge-rose' : 'badge-emerald'}`}>
                      {u.status}
                    </span>
                  </td>
                  <td>
                    <Button variant="secondary" size="sm" onClick={() => toggleAdminUserStatus(u.id)}>
                      {u.status.includes('Suspended') ? 'Restore' : 'Suspend'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Opportunity moderation queue</h3>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Listing</th>
                <th>Type</th>
                <th>Organization</th>
                <th>Decision</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {moderationQueue.map((item) => {
                const status = moderatedIds[item.id] || 'Pending review';
                return (
                  <tr key={item.id}>
                    <td><strong>{item.title}</strong></td>
                    <td><span className="badge">{item.type}</span></td>
                    <td>{item.org}</td>
                    <td>
                      <span className={`badge ${status === 'Approved' ? 'badge-emerald' : status === 'Flagged' ? 'badge-rose' : 'badge-amber'}`}>
                        {status}
                      </span>
                    </td>
                    <td>
                      <div className="flex-wrap">
                        <Button size="sm" variant="secondary" onClick={() => moderateOpportunity(item.id, 'Approved')}>
                          <CheckCircle2 size={14} strokeWidth={1.6} /> Approve
                        </Button>
                        <Button size="sm" variant="danger" onClick={() => moderateOpportunity(item.id, 'Flagged')}>
                          <XCircle size={14} strokeWidth={1.6} /> Flag
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
