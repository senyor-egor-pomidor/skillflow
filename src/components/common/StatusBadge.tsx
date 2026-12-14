import React from 'react';
import { type EmployeeStatus } from '../../data/mockData';

export const StatusBadge: React.FC<{ status: EmployeeStatus }> = ({ status }) => {
  const styles: Record<EmployeeStatus, { bg: string; text: string; border: string; dot: string }> = {
    'Завершён': {
      bg: 'var(--status-success-bg)',
      text: 'var(--status-success-text)',
      border: 'var(--status-success-border)',
      dot: 'var(--status-success-text)',
    },
    'В процессе': {
      bg: 'var(--accent-soft)',
      text: 'var(--accent-ink)',
      border: 'var(--border-default)',
      dot: 'var(--accent-ink)',
    },
    'Просрочен': {
      bg: 'var(--status-danger-bg)',
      text: 'var(--status-danger-text)',
      border: 'var(--status-danger-border)',
      dot: 'var(--status-danger-text)',
    },
  };

  const current = styles[status];

  return (
    <span
      className="sf-badge inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap"
      style={{
        backgroundColor: current.bg,
        color: current.text,
        borderColor: current.border,
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: current.dot }} />
      {status}
    </span>
  );
};
