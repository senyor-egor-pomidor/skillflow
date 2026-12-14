import React from 'react';
import { AlertTriangle, Inbox, RefreshCw, Plus } from 'lucide-react';
import { useAppState } from '../context/appState';

export const SkeletonBlock: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`animate-pulse rounded-md ${className}`}
    style={{ backgroundColor: 'var(--bg-subtle)' }}
  />
);

export const DashboardSkeleton: React.FC = () => (
  <div className="space-y-6">
    {/* 4 KPI Skeletons */}
    <div className="grid grid-cols-1 min-[370px]:grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-xl border p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
          }}
        >
          <div className="flex items-center justify-between">
            <SkeletonBlock className="h-4 w-32" />
            <SkeletonBlock className="h-8 w-8 rounded-lg" />
          </div>
          <SkeletonBlock className="mt-4 h-8 w-24" />
          <SkeletonBlock className="mt-3 h-3 w-36" />
        </div>
      ))}
    </div>

    {/* Chart + Attention Skeletons */}
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div
        className="rounded-xl border p-5 lg:col-span-2"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
        }}
      >
        <SkeletonBlock className="h-5 w-52" />
        <SkeletonBlock className="mt-2 h-3 w-72" />
        <SkeletonBlock className="mt-6 h-64 w-full rounded-lg" />
      </div>
      <div
        className="rounded-xl border p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
        }}
      >
        <SkeletonBlock className="h-5 w-40" />
        <div className="mt-5 space-y-3">
          {[0, 1, 2, 3].map((row) => (
            <SkeletonBlock key={row} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const TableSkeleton: React.FC = () => (
  <div
    className="overflow-hidden rounded-xl border"
    style={{
      backgroundColor: 'var(--bg-surface)',
      borderColor: 'var(--border-default)',
    }}
  >
    <div className="border-b p-4" style={{ borderColor: 'var(--border-default)' }}>
      <div className="flex flex-wrap gap-3">
        <SkeletonBlock className="h-9 w-64 rounded-lg" />
        <SkeletonBlock className="h-9 w-40 rounded-lg" />
        <SkeletonBlock className="h-9 w-40 rounded-lg" />
      </div>
    </div>
    <div className="divide-y" style={{ borderColor: 'var(--border-default)' }}>
      {[0, 1, 2, 3, 4, 5].map((row) => (
        <div key={row} className="flex items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-9 w-9 rounded-full" />
            <div className="space-y-1.5">
              <SkeletonBlock className="h-4 w-36" />
              <SkeletonBlock className="h-3 w-24" />
            </div>
          </div>
          <SkeletonBlock className="hidden h-4 w-28 sm:block" />
          <SkeletonBlock className="h-6 w-24 rounded-full" />
          <SkeletonBlock className="h-2.5 w-28 rounded-full" />
        </div>
      ))}
    </div>
  </div>
);

export const EmployeeCoursesSkeleton: React.FC = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="rounded-xl border p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
          }}
        >
          <SkeletonBlock className="h-4 w-28" />
          <SkeletonBlock className="mt-3 h-8 w-20" />
          <SkeletonBlock className="mt-3 h-2.5 w-full rounded-full" />
        </div>
      ))}
    </div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="rounded-xl border p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
          }}
        >
          <SkeletonBlock className="h-5 w-24 rounded-full" />
          <SkeletonBlock className="mt-3 h-5 w-3/4" />
          <SkeletonBlock className="mt-2 h-10 w-full" />
          <SkeletonBlock className="mt-4 h-2.5 w-full rounded-full" />
          <SkeletonBlock className="mt-4 h-9 w-full rounded-lg" />
        </div>
      ))}
    </div>
  </div>
);

interface EmptyStateProps {
  title?: string;
  description?: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export const EmptyStateCard: React.FC<EmptyStateProps> = ({
  title = 'Пока нет назначенных программ',
  description = 'Начните онбординг команды: назначьте первый курс или загрузите шаблон адаптации для отдела.',
  ctaLabel = 'Назначить обучение',
  onCtaClick,
}) => {
  const { setEdgeState } = useAppState();

  return (
    <div
      className="flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-16 text-center"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-default)',
      }}
    >
      <div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
        style={{
          backgroundColor: 'var(--accent-soft)',
          color: 'var(--accent-ink)',
        }}
      >
        <Inbox className="h-7 w-7" />
      </div>
      <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm" style={{ color: 'var(--text-secondary)' }}>
        {description}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onCtaClick ?? (() => setEdgeState('default'))}
          className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        >
          <Plus className="h-4 w-4" />
          {ctaLabel}
        </button>
      </div>
    </div>
  );
};

interface ErrorBannerProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export const ErrorStateBanner: React.FC<ErrorBannerProps> = ({
  title = 'Не удалось загрузить данные обучения',
  description = 'Сервер аналитики временно не отвечает (код 503). Проверьте подключение или повторите запрос.',
  onRetry,
}) => {
  const { setEdgeState } = useAppState();

  return (
    <div
      role="alert"
      className="flex flex-col items-start justify-between gap-4 rounded-xl border p-5 sm:flex-row sm:items-center"
      style={{
        backgroundColor: 'var(--status-danger-bg)',
        borderColor: 'var(--status-danger-border)',
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
          style={{ color: 'var(--status-danger-text)' }}
        >
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-semibold" style={{ color: 'var(--status-danger-text)' }}>
            {title}
          </h3>
          <p className="mt-0.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {description}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onRetry ?? (() => setEdgeState('default'))}
        className="inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors hover:opacity-85"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
          color: 'var(--text-primary)',
        }}
      >
        <RefreshCw className="h-3.5 w-3.5" />
        Повторить
      </button>
    </div>
  );
};
