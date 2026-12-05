import { Loader2 } from 'lucide-react';

export default function LoadingState({ message = 'Loading demo data...' }) {
  return (
    <div
      className="glass-card flex-center"
      style={{ padding: '3rem 1.5rem', flexDirection: 'column', textAlign: 'center' }}
    >
      <Loader2
        size={32}
        style={{ color: 'var(--accent-teal)', animation: 'spin 1s linear infinite' }}
      />
      <p style={{ marginTop: '0.75rem', marginBottom: 0, color: 'var(--text-muted)' }}>
        {message}
      </p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
