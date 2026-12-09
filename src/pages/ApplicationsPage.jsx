import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';

const filterOptions = [
  { key: 'all', label: 'All' },
  { key: 'job', label: 'Jobs' },
  { key: 'internship', label: 'Internships' },
  { key: 'freelance', label: 'Freelance' }
];

export default function ApplicationsPage() {
  const { applications, withdrawApplication } = useApp();
  const [filterType, setFilterType] = useState('all');
  const navigate = useNavigate();

  const visible = applications.filter((a) => filterType === 'all' || a.type === filterType);

  return (
    <DashboardLayout
      title="Application tracking"
      subtitle="Track or withdraw your demo applications and freelance proposals"
      badge={`Total: ${applications.length}`}
    >
      <div className="flex-wrap" style={{ marginBottom: '20px' }}>
        {filterOptions.map((opt) => (
          <Button
            key={opt.key}
            size="sm"
            variant={filterType === opt.key ? 'primary' : 'secondary'}
            onClick={() => setFilterType(opt.key)}
          >
            {opt.label}
          </Button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="No applications in this category"
          description="Browse opportunities and submit a demo application to track it here."
          actionLabel="Browse jobs"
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
                <th>Applied date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((app) => (
                <tr key={app.id}>
                  <td>
                    <strong>{app.title}</strong>
                    {app.note && (
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                        {app.note}
                      </div>
                    )}
                  </td>
                  <td><span className="badge">{app.type}</span></td>
                  <td>{app.organization}</td>
                  <td className="tabular-nums">{app.appliedAt}</td>
                  <td><span className="badge badge-teal">{app.status}</span></td>
                  <td>
                    <Button variant="ghost" size="sm" onClick={() => withdrawApplication(app.id)}>
                      <Trash2 size={14} strokeWidth={1.6} /> Withdraw
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
