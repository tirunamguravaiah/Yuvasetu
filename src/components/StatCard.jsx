export default function StatCard({ label, value, hint }) {
  return (
    <div className="glass-card" style={{ padding: '20px' }}>
      <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '8px' }}>
        {label}
      </div>
      <div
        className="tabular-nums"
        style={{
          fontSize: '28px',
          fontWeight: 600,
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
          lineHeight: 1.15
        }}
      >
        {value}
      </div>
      {hint && (
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>
          {hint}
        </div>
      )}
    </div>
  );
}
