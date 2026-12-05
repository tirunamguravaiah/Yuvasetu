import { Bell, CheckCheck } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';

export default function NotificationsPage() {
  const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead } = useApp();

  return (
    <DashboardLayout
      title="Notifications"
      subtitle="Activity updates from your local YuvaSetu demo session."
      badge={`${unreadCount} Unread`}
      actions={
        unreadCount > 0 && (
          <Button variant="secondary" size="sm" onClick={markAllNotificationsRead}>
            <CheckCheck size={15} /> Mark All Read
          </Button>
        )
      }
    >
      {notifications.length === 0 ? (
        <EmptyState title="No notifications" description="You're all caught up!" />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxWidth: 820 }}>
          {notifications.map((n) => (
            <div
              key={n.id}
              className="glass-card"
              style={{
                padding: '1.2rem',
                borderColor: n.read ? 'var(--border-subtle)' : 'var(--border-accent)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem'
              }}
            >
              <div style={{ display: 'flex', gap: '0.85rem' }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '10px',
                    background: 'var(--gradient-subtle)',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--accent-teal)',
                    flexShrink: 0
                  }}
                >
                  <Bell size={18} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <strong>{n.title}</strong>
                    {!n.read && <span className="badge badge-teal">New</span>}
                  </div>
                  <p style={{ margin: '0.25rem 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{n.message}</p>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>{n.time}</span>
                </div>
              </div>
              {!n.read && (
                <Button variant="ghost" size="sm" onClick={() => markNotificationRead(n.id)}>
                  Mark read
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
