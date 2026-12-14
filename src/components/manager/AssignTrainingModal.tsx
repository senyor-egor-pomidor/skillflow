import {validDate} from '../../data/demo';
import {track} from '../../data/analytics';
import {useDialog} from '../common/useDialog';
import React, { useState } from 'react';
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
  }) => Promise<string>;
}

export const AssignTrainingModal: React.FC<AssignTrainingModalProps> = ({
  isOpen,
  employees,
  preselectedEmployeeId,
  onClose,
  onAssign,
}) => {
  const [employeeId, setEmployeeId] = useState(preselectedEmployeeId ?? '');
  const [message,setMessage] = useState('');
  const [courseId, setCourseId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<{ employeeId?: string; courseId?: string; dueDate?: string }>({});



  const [today] = useState(() => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  });
  const dialogRef = useDialog(isOpen, onClose);
  if (!isOpen) return null;

  const validate = () => {
    const nextErrors: { employeeId?: string; courseId?: string; dueDate?: string } = {};
    if (!employeeId) nextErrors.employeeId = 'Выберите сотрудника из списка';
    if (!courseId) nextErrors.courseId = 'Выберите учебную программу';
    if (!dueDate) {
      nextErrors.dueDate = 'Укажите срок обучения';
    } else if (!validDate(dueDate) || dueDate < today) {
      nextErrors.dueDate = 'Выберите сегодняшнюю или будущую дату';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    if (!validate()) {track('scenario_error',{reason:'invalid_assignment'}); return;}
    setMessage(await onAssign({ employeeId, courseId, dueDate, comment: comment.trim() }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="assign-modal-title"
        className="relative z-10 w-full max-h-[90dvh] overflow-y-auto max-w-lg rounded-2xl border p-6"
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
            <label htmlFor="assign-employeeId" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              <Users className="h-3.5 w-3.5" style={{ color: 'var(--accent-ink)' }} />
              Сотрудник
            </label>
            <select id="assign-employeeId" aria-invalid={Boolean(errors.employeeId)} aria-describedby={errors.employeeId ? 'error-employeeId' : undefined}
              value={employeeId}
              onChange={(e) => {setMessage(''); setEmployeeId(e.target.value);}}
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
              <p id="error-employeeId" role="alert" className="mt-1 text-xs" style={{ color: 'var(--status-danger-text)' }}>
                {errors.employeeId}
              </p>
            )}
          </div>

          {/* Course */}
          <div>
            <label htmlFor="assign-courseId" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              <BookOpen className="h-3.5 w-3.5" style={{ color: 'var(--accent-ink)' }} />
              Курс или программа
            </label>
            <select id="assign-courseId" aria-invalid={Boolean(errors.courseId)} aria-describedby={errors.courseId ? 'error-courseId' : undefined}
              value={courseId}
              onChange={(e) => {setMessage(''); setCourseId(e.target.value);}}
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
              <p id="error-courseId" role="alert" className="mt-1 text-xs" style={{ color: 'var(--status-danger-text)' }}>
                {errors.courseId}
              </p>
            )}
          </div>

          {/* Deadline */}
          <div>
            <label htmlFor="assign-dueDate" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent-ink)' }} />
              Срок прохождения (дедлайн)
            </label>
            <input id="assign-dueDate" aria-invalid={Boolean(errors.dueDate)} aria-describedby={errors.dueDate ? 'error-dueDate' : undefined}
              type="date" min={today} max="9999-12-31"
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
              <p id="error-dueDate" role="alert" className="mt-1 text-xs" style={{ color: 'var(--status-danger-text)' }}>
                {errors.dueDate}
              </p>
            )}
          </div>

          {/* Comment */}
          <div>
            <label htmlFor="assign-comment" className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              Комментарий · только вымышленные данные
            </label>
            <textarea id="assign-comment" maxLength={500}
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
        {message && <p role="alert">{message}</p>}
        </form>
      </div>
    </div>
  );
};
