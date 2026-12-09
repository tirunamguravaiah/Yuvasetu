import { NavLink, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Briefcase,
  Laptop,
  Building2,
  ShieldCheck,
  User,
  Edit3,
  FileText,
  Bookmark,
  ClipboardList,
  Bell,
  Settings,
  LogOut
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getInitials } from '../utils/helpers';

export default function Sidebar() {
  const { currentUser, switchDemoRole, demoLogout } = useApp();
  const navigate = useNavigate();

  const handleRoleSwitch = (role, path) => {
    switchDemoRole(role);
    navigate(path);
  };

  const roleLinks = [
    { role: 'student', to: '/dashboard/student', label: 'Student hub', icon: GraduationCap },
    { role: 'job-seeker', to: '/dashboard/job-seeker', label: 'Job seeker hub', icon: Briefcase },
    { role: 'freelancer', to: '/dashboard/freelancer', label: 'Freelancer hub', icon: Laptop },
    { role: 'employer', to: '/dashboard/employer', label: 'Employer hub', icon: Building2 },
    { role: 'admin', to: '/dashboard/admin', label: 'Admin demo', icon: ShieldCheck }
  ];

  const accountLinks = [
    { to: '/profile', label: 'My profile', icon: User },
    { to: '/profile/edit', label: 'Edit profile', icon: Edit3 },
    { to: '/resume-builder', label: 'Resume builder', icon: FileText },
    { to: '/saved', label: 'Saved items', icon: Bookmark },
    { to: '/applications', label: 'Applications', icon: ClipboardList },
    { to: '/notifications', label: 'Notifications', icon: Bell },
    { to: '/settings', label: 'Settings', icon: Settings }
  ];

  return (
    <aside className="dashboard-sidebar" aria-label="Dashboard navigation">
      <div className="glass-card" style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-md)',
            background: 'var(--text-primary)',
            color: 'var(--bg-primary)',
            display: 'grid',
            placeItems: 'center',
            fontSize: '13px',
            fontWeight: 600,
            flexShrink: 0
          }}
        >
          {getInitials(currentUser?.name)}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 500, fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {currentUser?.name}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            {currentUser?.roleLabel}
          </div>
        </div>
      </div>

      <div>
        <div className="filter-group-title" style={{ paddingLeft: '12px', marginBottom: '8px' }}>
          Role dashboards
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {roleLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => handleRoleSwitch(item.role, item.to)}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} strokeWidth={1.6} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>

      <div>
        <div className="filter-group-title" style={{ paddingLeft: '12px', marginBottom: '8px' }}>
          Account and tracking
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {accountLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} strokeWidth={1.6} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="sidebar-link"
        style={{ background: 'transparent', cursor: 'pointer', marginTop: 'auto', color: 'var(--status-danger)' }}
        onClick={() => {
          demoLogout();
          navigate('/login');
        }}
      >
        <LogOut size={16} strokeWidth={1.6} />
        <span>Sign out</span>
      </button>
    </aside>
  );
}
