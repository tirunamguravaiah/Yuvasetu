import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';

export default function ApplicationsPage() {
  const { applications } = useApp();
  const [filterType, setFilterType] = useState('all');
  const navigate = useNavigate();

  const visible = applications.filter((a) => filterType === 'all' || a.type === filterType);

  return (
    <DashboardLayout
      title="Application Tracking"
      subtitle="Track your demo applications and freelance proposals."
      badge={`Total: ${applications.length}`}
    >
      <div className="flex-wrap" style={{ marginBottom: '1.5rem' }}>
        {['all', 'job', 'internship', 'freelance'].map((t) => (
          <Button
            key={t}
            size="sm"
            variant={filterType === t ? 'primary' : 'secondary'}
            onClick={() => setFilterType(t)}
          >
            {t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
          </Button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="No applications in this category"
          description="Browse opportunities and submit a demo application to track it here."
          actionLabel="Browse Jobs"
          onAction={() => navigate('/jobs')}
        />
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Opportunity</th>
                <th>Type</th>
                <th>Organization / Client</th>
                <th>Applied Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((app) => (
                <tr key={app.id}>
                  <td>
                    <strong>{app.title}</strong>
                    {app.note && (
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                        {app.note}
                      </div>
                    )}
                  </td>
                  <td><span className="badge badge-purple">{app.type}</span></td>
                  <td>{app.organization}</td>
                  <td>{app.appliedAt}</td>
                  <td><span className="badge badge-teal">{app.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
