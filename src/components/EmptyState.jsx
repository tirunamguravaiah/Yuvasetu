import { SearchX } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  title = 'No matching results found',
  description = 'Try adjusting your search keywords or clearing active filters.',
  actionLabel,
  onAction
}) {
  return (
    <div
      className="glass-card"
      style={{
        padding: '3rem 1.5rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.75rem'
      }}
    >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: '14px',
          background: 'var(--gradient-subtle)',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--accent-teal)'
        }}
      >
        <SearchX size={24} />
      </div>
      <h3 style={{ margin: 0 }}>{title}</h3>
      <p style={{ maxWidth: 420, margin: 0, color: 'var(--text-muted)' }}>{description}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction} style={{ marginTop: '0.5rem' }}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
