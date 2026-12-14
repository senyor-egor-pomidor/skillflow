import {useDialog} from '../common/useDialog';
import React from 'react';
import { X, Mail, User, Calendar, Flame, Award, BookOpen, Plus } from 'lucide-react';
import { type Employee } from '../../data/mockData';
import { StatusBadge } from '../common/StatusBadge';

interface EmployeeDrawerProps {
  employee: Employee | null;
  onClose: () => void;
  onAssignCourse: (employeeId: string) => void;
}

export const EmployeeDrawer: React.FC<EmployeeDrawerProps> = ({
  employee,
  onClose,
  onAssignCourse,
}) => {
  const dialogRef = useDialog(Boolean(employee), onClose);
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        ref={dialogRef}
        tabIndex={-1}
        role="dialog" aria-modal="true"
        aria-label={`Карточка сотрудника ${employee.name}`}
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between gap-4 border-b p-5"
          style={{ borderColor: 'var(--border-default)' }}
        >
          <div className="flex items-center gap-3.5">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
              style={{ backgroundColor: employee.avatarColor }}
            >
              {employee.initials}
            </span>
            <div>
              <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                {employee.name}
              </h2>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {employee.role} · {employee.department}
              </p>
              <div className="mt-1.5">
                <StatusBadge status={employee.status} />
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть карточку"
            className="rounded-lg p-1.5 transition-colors hover:opacity-75"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {/* Overall Progress */}
          <div
            className="rounded-xl border p-4"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-default)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                Общий прогресс онбординга
              </span>
              <span className="font-mono-kpi text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                {employee.progress}%
              </span>
            </div>
            <div
              className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
            >
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${employee.progress}%`,
                  backgroundColor:
                    employee.status === 'Просрочен'
                      ? '#EF4444'
                      : employee.status === 'Завершён'
                      ? '#10B981'
                      : 'var(--accent-primary)',
                }}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg p-2" style={{ backgroundColor: 'var(--bg-surface)' }}>
                <div className="flex items-center justify-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Дней</span>
                </div>
                <p className="font-mono-kpi mt-1 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {employee.adaptationDays}
                </p>
              </div>
              <div className="rounded-lg p-2" style={{ backgroundColor: 'var(--bg-surface)' }}>
                <div className="flex items-center justify-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <Flame className="h-3.5 w-3.5 text-amber-500" />
                  <span>Стрик</span>
                </div>
                <p className="font-mono-kpi mt-1 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {employee.streakDays} дн.
                </p>
              </div>
              <div className="rounded-lg p-2" style={{ backgroundColor: 'var(--bg-surface)' }}>
                <div className="flex items-center justify-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <Award className="h-3.5 w-3.5" style={{ color: 'var(--accent-ink)' }} />
                  <span>Опыт</span>
                </div>
                <p className="font-mono-kpi mt-1 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {employee.xp} XP
                </p>
              </div>
            </div>
          </div>

          {/* Meta Info */}
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center gap-2.5" style={{ color: 'var(--text-secondary)' }}>
              <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <span>{employee.email}</span>
            </div>
            <div className="flex items-center gap-2.5" style={{ color: 'var(--text-secondary)' }}>
              <User className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <span>Ментор: {employee.mentor}</span>
            </div>
            <div className="flex items-center gap-2.5" style={{ color: 'var(--text-secondary)' }}>
              <Calendar className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <span>Дата выхода: {employee.startDate}</span>
            </div>
          </div>

          {/* Course History */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" style={{ color: 'var(--accent-ink)' }} />
                <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  История курсов ({employee.courseHistory.length})
                </h3>
              </div>
            </div>
            <div className="space-y-3">
              {employee.courseHistory.map((item) => (
                <div
                  key={item.courseId}
                  className="rounded-xl border p-3.5"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-default)',
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
                      {item.courseTitle}
                    </p>
                    <StatusBadge status={item.status} />
                  </div>
                  <div className="mt-2.5 flex items-center gap-2.5">
                    <div
                      className="h-1.5 flex-1 overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--bg-subtle)' }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${item.progress}%`,
                          backgroundColor:
                            item.status === 'Просрочен'
                              ? '#EF4444'
                              : item.status === 'Завершён'
                              ? '#10B981'
                              : 'var(--accent-primary)',
                        }}
                      />
                    </div>
                    <span className="font-mono-kpi text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {item.progress}%
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {item.comment && <span className="[overflow-wrap:anywhere]">Комментарий: {item.comment}</span>}
                      <span>Дедлайн: {item.dueDate}</span>
                    {item.score !== undefined && (
                      <span className="font-mono-kpi font-semibold" style={{ color: 'var(--status-success-text)' }}>
                        Тест: {item.score}%
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="border-t p-4"
          style={{ borderColor: 'var(--border-default)' }}
        >
          <button
            type="button"
            onClick={() => onAssignCourse(employee.id)}
            className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            <Plus className="h-4 w-4" />
            Назначить дополнительный курс
          </button>
        </div>
      </aside>
    </div>
  );
};
