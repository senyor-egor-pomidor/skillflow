import React, { useState } from 'react';
import {
  TrendingUp,
  CheckCircle2,
  Users,
  Clock,
  AlertCircle,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { DEPARTMENTS, type Employee, MONTHLY_STATS } from '../../data/mockData';
import { ACCENT_PRESETS, useAppState } from '../../context/AppStateContext';
import { DashboardSkeleton, EmptyStateCard, ErrorStateBanner } from '../EdgeStateViews';
import { StatusBadge } from '../common/StatusBadge';

interface ManagerDashboardProps {
  employees: Employee[];
  onSelectEmployee: (emp: Employee) => void;
  onOpenAssignModal: (preselectedEmployeeId?: string) => void;
}

export const ManagerDashboard: React.FC<ManagerDashboardProps> = ({
  employees,
  onSelectEmployee,
  onOpenAssignModal,
}) => {
  const { edgeState, accent } = useAppState();
  const accentHex = ACCENT_PRESETS[accent].hex;
  const [chartMode, setChartMode] = useState<'departments' | 'dynamics'>('departments');

  if (edgeState === 'loading') {
    return <DashboardSkeleton />;
  }

  if (edgeState === 'error') {
    return <ErrorStateBanner />;
  }

  if (edgeState === 'empty') {
    return (
      <EmptyStateCard
        title="Данные по онбордингу ещё не собраны"
        description="Назначьте первый учебный трек сотрудникам, чтобы видеть аналитику по отделам и скорости адаптации."
        ctaLabel="Назначить обучение"
        onCtaClick={() => onOpenAssignModal()}
      />
    );
  }

  const avgProgress = Math.round(
    employees.reduce((sum, emp) => sum + emp.progress, 0) / Math.max(employees.length, 1)
  );
  const completedCount = employees.filter((e) => e.status === 'Завершён').length;
  const completionRate = Math.round((completedCount / Math.max(employees.length, 1)) * 100);
  const avgAdaptationDays = Math.round(
    employees.reduce((sum, emp) => sum + emp.adaptationDays, 0) / Math.max(employees.length, 1)
  );

  const attentionEmployees = employees
    .filter((e) => e.status === 'Просрочен' || e.progress < 50)
    .slice(0, 5);

  const kpis = [
    {
      label: 'Средний прогресс онбординга',
      value: `${avgProgress}%`,
      delta: '+6.4% к ноябрю',
      positive: true,
      icon: TrendingUp,
    },
    {
      label: 'Завершение курсов',
      value: `${completionRate}%`,
      delta: `${completedCount} из ${employees.length} в графике`,
      positive: true,
      icon: CheckCircle2,
    },
    {
      label: 'Активные сотрудники',
      value: `${employees.length}`,
      delta: '6 отделов на платформе',
      positive: true,
      icon: Users,
    },
    {
      label: 'Ср. время адаптации',
      value: `${avgAdaptationDays} дн.`,
      delta: '-3 дня к прошлому кварталу',
      positive: true,
      icon: Clock,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="sf-card border transition-shadow hover:shadow-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {kpi.label}
                </p>
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p
                className="font-mono-kpi mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {kpi.value}
              </p>
              <div className="mt-2 flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--status-success-text)' }}>
                <ArrowUpRight className="h-3.5 w-3.5" />
                <span>{kpi.delta}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Analytics + Attention */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Chart Card */}
        <div
          className="sf-card border lg:col-span-2"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                Прогресс онбординга по отделам
              </h2>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                {chartMode === 'departments'
                  ? 'Сравнение текущего среднего прогресса и доли завершения (%)'
                  : 'Динамика среднего завершения программ за последние 6 месяцев'}
              </p>
            </div>
            <div
              className="inline-flex self-start rounded-lg p-1"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
            >
              <button
                type="button"
                onClick={() => setChartMode('departments')}
                className="rounded-md px-2.5 py-1 text-xs font-medium transition-all"
                style={{
                  backgroundColor: chartMode === 'departments' ? 'var(--bg-surface)' : 'transparent',
                  color: chartMode === 'departments' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                По отделам
              </button>
              <button
                type="button"
                onClick={() => setChartMode('dynamics')}
                className="rounded-md px-2.5 py-1 text-xs font-medium transition-all"
                style={{
                  backgroundColor: chartMode === 'dynamics' ? 'var(--bg-surface)' : 'transparent',
                  color: chartMode === 'dynamics' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                За 6 месяцев
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {chartMode === 'departments' ? (
                <BarChart data={DEPARTMENTS} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    tickFormatter={(val: string) => (val.length > 12 ? `${val.slice(0, 11)}…` : val)}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    unit="%"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-default)',
                      borderRadius: '10px',
                      color: 'var(--text-primary)',
                      fontSize: '12px',
                    }}
                    formatter={(value: unknown, name: unknown) => [
                      `${value}%`,
                      name === 'avgProgress' ? 'Средний прогресс' : 'Завершение курсов',
                    ]}
                  />
                  <Bar dataKey="avgProgress" name="avgProgress" fill={accentHex} radius={[6, 6, 0, 0]} maxBarSize={32} />
                  <Bar dataKey="completionRate" name="completionRate" fill="#10B981" radius={[6, 6, 0, 0]} maxBarSize={32} />
                </BarChart>
              ) : (
                <AreaChart data={MONTHLY_STATS} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="skillflowGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={accentHex} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={accentHex} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" vertical={false} />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[40, 100]}
                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    unit="%"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-default)',
                      borderRadius: '10px',
                      color: 'var(--text-primary)',
                      fontSize: '12px',
                    }}
                    formatter={(value: unknown) => [`${value}%`, 'Средний прогресс']}
                  />
                  <Area
                    type="monotone"
                    dataKey="avgCompletion"
                    stroke={accentHex}
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#skillflowGradient)"
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attention Block */}
        <div
          className="sf-card border"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4" style={{ color: 'var(--status-danger-text)' }} />
              <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                Требуют внимания
              </h2>
            </div>
            <span
              className="font-mono-kpi rounded-full px-2 py-0.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--status-danger-bg)',
                color: 'var(--status-danger-text)',
              }}
            >
              {attentionEmployees.length}
            </span>
          </div>

          <div className="space-y-2.5">
            {attentionEmployees.map((emp) => (
              <button
                key={emp.id}
                type="button"
                onClick={() => onSelectEmployee(emp)}
                className="flex w-full items-center justify-between gap-3 rounded-lg border p-3 text-left transition-colors hover:opacity-90"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-default)',
                }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: emp.avatarColor }}
                  >
                    {emp.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {emp.name}
                    </p>
                    <p className="truncate text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {emp.department} · просрочено: {emp.overdueCourses}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <StatusBadge status={emp.status} />
                  <ChevronRight className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
