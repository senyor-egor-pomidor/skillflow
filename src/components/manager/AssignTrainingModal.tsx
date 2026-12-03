import React, { useEffect, useState } from 'react';
import { X, Calendar, BookOpen, Users } from 'lucide-react';
import { COURSES, type Employee } from '../../data/mockData';

interface AssignTrainingModalProps {
  isOpen: boolean;
  employees: Employee[];
  preselectedEmployeeId?: string;
  onClose: () => void;
  onAssign: (payload: {
    employeeId: string;
    courseId: string;
    dueDate: string;
    comment: string;
  }) => void;
}

export const AssignTrainingModal: React.FC<AssignTrainingModalProps> = ({
  isOpen,
  employees,
  preselectedEmployeeId,
  onClose,
  onAssign,
}) => {
  const [employeeId, setEmployeeId] = useState('');
  const [courseId, setCourseId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<{ employeeId?: string; courseId?: string; dueDate?: string }>({});

  useEffect(() => {
    if (isOpen) {
      setEmployeeId(preselectedEmployeeId ?? '');
      setCourseId('');
      setDueDate('');
      setComment('');
      setErrors({});
    }
  }, [isOpen, preselectedEmployeeId]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors: { employeeId?: string; courseId?: string; dueDate?: string } = {};
    if (!employeeId) nextErrors.employeeId = 'Выберите сотрудника из списка';
    if (!courseId) nextErrors.courseId = 'Выберите учебную программу';
    if (!dueDate) {
      nextErrors.dueDate = 'Укажите дату дедлайна';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onAssign({ employeeId, courseId, dueDate, comment });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="assign-modal-title"
        className="relative z-10 w-full max-w-lg rounded-2xl border p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="assign-modal-title" className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              Назначить обучение
            </h2>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Сотрудник получит уведомление и курс появится в разделе «Моё обучение»
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть модальное окно"
            className="rounded-lg p-1.5 hover:opacity-75"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Employee */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              <Users className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
              Сотрудник
            </label>
            <select
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: errors.employeeId ? '#EF4444' : 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            >
              <option value="">Выберите сотрудника...</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} — {emp.department}
                </option>
              ))}
            </select>
            {errors.employeeId && (
              <p className="mt-1 text-xs" style={{ color: 'var(--status-danger-text)' }}>
                {errors.employeeId}
              </p>
            )}
          </div>

          {/* Course */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              <BookOpen className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
              Курс или программа
            </label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: errors.courseId ? '#EF4444' : 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            >
              <option value="">Выберите курс...</option>
              {COURSES.map((crs) => (
                <option key={crs.id} value={crs.id}>
                  {crs.title} ({crs.durationHours} ч · +{crs.xpReward} XP)
                </option>
              ))}
            </select>
            {errors.courseId && (
              <p className="mt-1 text-xs" style={{ color: 'var(--status-danger-text)' }}>
                {errors.courseId}
              </p>
            )}
          </div>

          {/* Deadline */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
              Срок прохождения (дедлайн)
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: errors.dueDate ? '#EF4444' : 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            />
            {errors.dueDate && (
              <p className="mt-1 text-xs" style={{ color: 'var(--status-danger-text)' }}>
                {errors.dueDate}
              </p>
            )}
          </div>

          {/* Comment */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              Комментарий руководителя (необязательно)
            </label>
            <textarea
              rows={2}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Например: приоритет на эту неделю перед выходом на проект..."
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:opacity-80"
              style={{
                borderColor: 'var(--border-default)',
                color: 'var(--text-secondary)',
              }}
            >
              Отмена
            </button>
            <button
              type="submit"
              className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              Назначить курс
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
