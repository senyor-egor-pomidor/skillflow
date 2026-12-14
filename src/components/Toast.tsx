import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useAppState } from '../context/appState';

export const ToastContainer: React.FC = () => {
  const { toast, dismissToast } = useAppState();

  if (!toast) return null;

  return (
    <div className="fixed right-4 top-16 z-50 w-[calc(100%-2rem)] max-w-sm">
      <div
        role="status"
        className="flex items-start gap-3 rounded-xl border p-4 transition-all"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--status-success-border)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <CheckCircle2
          className="mt-0.5 h-5 w-5 shrink-0"
          style={{ color: 'var(--status-success-text)' }}
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {toast.title}
          </p>
          {toast.description && (
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {toast.description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Закрыть уведомление"
          className="rounded p-1 hover:opacity-70"
          style={{ color: 'var(--text-muted)' }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
