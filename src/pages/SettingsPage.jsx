import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { useApp } from '../context/AppContext';

export default function SettingsPage() {
  const { currentUser, switchDemoRole, resetAllDemoData } = useApp();
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <DashboardLayout
      title="Settings and demo controls"
      subtitle="Manage your browser localStorage demo state and active persona"
      badge="Frontend settings"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: 680 }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Active demo persona</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Currently viewing as <strong>{currentUser?.name}</strong> ({currentUser?.roleLabel}). Switch roles anytime without a backend.
          </p>
          <div className="flex-wrap">
            {['student', 'job-seeker', 'freelancer', 'employer', 'admin'].map((r) => (
              <Button
                key={r}
                size="sm"
                variant={currentUser?.role === r ? 'primary' : 'secondary'}
                onClick={() => switchDemoRole(r)}
              >
                {r}
              </Button>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Reset localStorage demo data</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Restore default sample applications, bookmarks, custom job postings, resume draft, and notifications.
          </p>
          <Button variant="danger" size="sm" onClick={() => setConfirmOpen(true)}>
            <RotateCcw size={14} strokeWidth={1.6} /> Reset all demo data
          </Button>
        </div>
      </div>

      <Modal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} title="Reset all demo data">
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
          This will clear your custom job posts, resume draft, and application changes in localStorage and restore initial sample data.
        </p>
        <div className="flex-between">
          <Button variant="ghost" onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button
            variant="danger"
            onClick={() => {
              resetAllDemoData();
              setConfirmOpen(false);
            }}
          >
            Reset demo data
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
