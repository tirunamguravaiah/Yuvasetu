import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function NotificationToast() {
  const { toasts, dismissToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'error'
            ? AlertTriangle
            : toast.type === 'info'
              ? Info
              : CheckCircle2;

        return (
          <div key={toast.id} className="toast-item">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Icon size={16} strokeWidth={1.6} style={{ flexShrink: 0 }} />
              <span>{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'inherit',
                opacity: 0.7,
                cursor: 'pointer'
              }}
              aria-label="Dismiss notification"
            >
              <X size={14} strokeWidth={1.6} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
