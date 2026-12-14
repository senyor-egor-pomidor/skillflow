import React, { useState } from 'react';
import {
  TrendingUp,
  CheckCircle2,
  Users,
  Clock,
  AlertCircle,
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
import { ACCENT_PRESETS, useAppState } from '../../context/appState';
import { DashboardSkeleton, EmptyStateCard, ErrorStateBanner } from '../EdgeStateViews';
import { StatusBadge } from '../common/StatusBadge';

interface ManagerDashboardProps {
  employees: Employee[];
  onSelectEmployee: (emp: Employee) => void;
  onOpenEmployees: () => void;
  onOpenAssignModal: (preselectedEmployeeId?: string) => void;
}

export const ManagerDashboard: React.FC<ManagerDashboardProps> = ({
  employees,
  onSelectEmployee,
  onOpenAssignModal,
  onOpenEmployees,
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
    .sort((a, b) => Number(b.status === 'Просрочен') - Number(a.status === 'Просрочен') || a.progress - b.progress);
  const visibleAttention = attentionEmployees.slice(0, 5);

  const kpis = [
    {
      label: 'Средний прогресс онбординга',
      value: `${avgProgress}%`,
      detail: 'По всем демопрофилям',
      icon: TrendingUp,
    },
    {
      label: 'Завершили онбординг',
      value: `${completionRate}%`,
      detail: `${completedCount} из ${employees.length} сотрудников`,
      icon: CheckCircle2,
    },
    {
      label: 'Сотрудники в демо',
      value: `${employees.length}`,
      detail: `Отделов: ${new Set(employees.map(employee => employee.department)).size}`,
      icon: Users,
    },
    {
      label: 'Ср. время адаптации',
      value: `${avgAdaptationDays} дн.`,
      detail: 'По срокам в демопрофилях',
      icon: Clock,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 KPI Cards */}
      <div className="grid auto-rows-fr grid-cols-2 gap-2 sm:gap-4 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="flex h-full min-w-0 flex-col rounded-[var(--radius-md)] border p-3 transition-shadow hover:shadow-sm sm:p-[var(--card-pad)]"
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
                    color: 'var(--accent-ink)',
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
              <p className="mt-auto pt-2 text-xs text-[var(--text-secondary)]">{kpi.detail}</p>
            </div>
          );
        })}
      </div>

      {/* Main Analytics + Attention */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(270px,1fr)_2fr]">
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

          <p className="mb-3 text-xs text-[var(--text-secondary)]">Сначала просроченные назначения, затем низкий прогресс.</p>
          <button type="button" onClick={onOpenEmployees} className="mb-3 min-h-11 rounded-md px-2 text-left text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-soft)]">
            Открыть список сотрудников
          </button>
          {visibleAttention.length === 0 && <p className="text-sm text-[var(--text-secondary)]">Нет сотрудников, требующих внимания.</p>}
          <div className="space-y-2.5">
            {visibleAttention.map((emp) => (
              <button
                key={emp.id}
                type="button"
                onClick={() => onSelectEmployee(emp)}
                className="flex w-full flex-wrap items-center justify-between gap-2 rounded-lg border p-3 text-left transition-colors hover:opacity-90"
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
                    <p className="break-words text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {emp.name}
                    </p>
                    <p className="break-words text-xs" style={{ color: 'var(--text-secondary)' }}>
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

        {/* Chart Card */}
        <div
          className="sf-card min-w-0 border"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <div>
              <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                {chartMode === 'departments' ? 'Прогресс по отделам' : 'Динамика обучения'}
              </h2>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                {chartMode === 'departments'
                  ? 'Средний прогресс и доля завершения, %'
                  : 'Завершение программ за 6 месяцев'}
              </p>
            </div>
            <div
              className="inline-flex self-start rounded-lg p-1"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
            >
              <button
                type="button"
                aria-pressed={chartMode === 'departments'}
                onClick={() => setChartMode('departments')}
                className="min-h-9 rounded-md px-2.5 py-1 text-xs font-medium transition-all"
                style={{
                  backgroundColor: chartMode === 'departments' ? 'var(--bg-surface)' : 'transparent',
                  color: chartMode === 'departments' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                По отделам
              </button>
              <button
                type="button"
                aria-pressed={chartMode === 'dynamics'}
                onClick={() => setChartMode('dynamics')}
                className="min-h-9 rounded-md px-2.5 py-1 text-xs font-medium transition-all"
                style={{
                  backgroundColor: chartMode === 'dynamics' ? 'var(--bg-surface)' : 'transparent',
                  color: chartMode === 'dynamics' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                За 6 месяцев
              </button>
            </div>
          </div>

          {chartMode === 'departments' && (
            <ul aria-label="Легенда графика" className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
              <li className="flex items-center gap-2"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: accentHex }} />Средний прогресс</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm bg-[#078365]" />Доля завершения</li>
            </ul>
          )}
          <p className="mb-2 text-xs text-[var(--text-secondary)]">Демоданные · график не зависит от назначений</p>
          <div className="h-72 w-full xl:h-96">
            <ResponsiveContainer width="100%" height="100%">
              {chartMode === 'departments' ? (
                <BarChart layout="vertical" data={DEPARTMENTS} margin={{ top: 8, right: 17, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} ticks={[0, 50, 100]} unit="%"
                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="name" width={112} interval={0}
                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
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
                  <Bar isAnimationActive={false} dataKey="avgProgress" name="avgProgress" fill={accentHex} radius={[0, 5, 5, 0]} maxBarSize={32} />
                  <Bar isAnimationActive={false} dataKey="completionRate" name="completionRate" fill="#078365" radius={[0, 5, 5, 0]} maxBarSize={32} />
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
                    formatter={(value: unknown) => [`${value}%`, 'Завершение программ']}
                  />
                  <Area isAnimationActive={false}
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

      </div>
    </div>
  );
};
