import { Link } from 'react-router-dom';
import { Edit3, Mail, MapPin, Phone, GraduationCap } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { getInitials } from '../utils/helpers';

export default function ProfilePage() {
  const { currentUser } = useApp();

  return (
    <DashboardLayout
      title="My profile"
      subtitle="View your local demo profile details"
      badge="Profile · Demo state"
      actions={
        <Link to="/profile/edit">
          <Button size="sm">
            <Edit3 size={15} strokeWidth={1.6} /> Edit profile
          </Button>
        </Link>
      }
    >
      <div className="glass-card" style={{ padding: '24px', maxWidth: 780 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 'var(--radius-lg)',
              background: 'var(--text-primary)',
              color: 'var(--bg-primary)',
              display: 'grid',
              placeItems: 'center',
              fontSize: '20px',
              fontWeight: 600
            }}
          >
            {getInitials(currentUser?.name)}
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '20px' }}>{currentUser?.name}</h2>
            <p style={{ margin: '4px 0', color: 'var(--text-secondary)', fontSize: '14px' }}>{currentUser?.headline}</p>
            <span className="badge">{currentUser?.roleLabel}</span>
          </div>
        </div>

        <div className="grid grid-2" style={{ marginBottom: '24px', fontSize: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <Mail size={16} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {currentUser?.email}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <MapPin size={16} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {currentUser?.location}
          </div>
          <div className="tabular-nums" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <Phone size={16} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {currentUser?.phone || '+91 98765 00000'}
          </div>
          {currentUser?.college && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
              <GraduationCap size={16} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} /> {currentUser.college}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '15px', marginBottom: '6px' }}>About</h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>{currentUser?.bio}</p>
        </div>

        <div>
          <h3 style={{ fontSize: '15px', marginBottom: '8px' }}>Skills</h3>
          <div className="flex-wrap">
            {(currentUser?.skills || []).map((s) => (
              <span key={s} className="badge">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
