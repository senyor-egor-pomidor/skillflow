import React, { useMemo, useState } from 'react';
import { Search, ArrowUpDown, ArrowUp, ArrowDown, Filter, Plus } from 'lucide-react';
import { DEPARTMENTS, type Employee, type EmployeeStatus } from '../../data/mockData';
import { useAppState } from '../../context/appState';
import { EmptyStateCard, ErrorStateBanner, TableSkeleton } from '../EdgeStateViews';
import { StatusBadge } from '../common/StatusBadge';

interface EmployeesTableProps {
  employees: Employee[];
  onSelectEmployee: (emp: Employee) => void;
  onOpenAssignModal: () => void;
}

type SortDirection = 'none' | 'asc' | 'desc';

export const EmployeesTable: React.FC<EmployeesTableProps> = ({
  employees,
  onSelectEmployee,
  onOpenAssignModal,
}) => {
  const { edgeState } = useAppState();
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('Все');
  const [statusFilter, setStatusFilter] = useState<'Все' | EmployeeStatus>('Все');
  const [sortDirection, setSortDirection] = useState<SortDirection>('none');

  const filteredEmployees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = employees.filter((emp) => {
      const matchesSearch =
        !query ||
        emp.name.toLowerCase().includes(query) ||
        emp.role.toLowerCase().includes(query) ||
        emp.email.toLowerCase().includes(query);
      const matchesDept = departmentFilter === 'Все' || emp.department === departmentFilter;
      const matchesStatus = statusFilter === 'Все' || emp.status === statusFilter;
      return matchesSearch && matchesDept && matchesStatus;
    });

    if (sortDirection === 'asc') {
      return [...list].sort((a, b) => a.progress - b.progress);
    }
    if (sortDirection === 'desc') {
      return [...list].sort((a, b) => b.progress - a.progress);
    }
    return list;
  }, [employees, searchQuery, departmentFilter, statusFilter, sortDirection]);

  const cycleSort = () => {
    setSortDirection((prev) => (prev === 'none' ? 'desc' : prev === 'desc' ? 'asc' : 'none'));
  };

  if (edgeState === 'loading') {
    return <TableSkeleton />;
  }

  if (edgeState === 'error') {
    return <ErrorStateBanner title="Не удалось загрузить список сотрудников" />;
  }

  if (edgeState === 'empty') {
    return (
      <EmptyStateCard
        title="Список сотрудников пуст"
        description="Добавьте сотрудников из HRIS или назначьте первую программу адаптации."
        ctaLabel="Назначить обучение"
        onCtaClick={onOpenAssignModal}
      />
    );
  }

  return (
    <div
      className="overflow-hidden border"
      style={{
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-default)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Toolbar */}
      <div
        className="flex flex-col gap-3 border-b p-4 lg:flex-row lg:items-center lg:justify-between"
        style={{ borderColor: 'var(--border-default)' }}
      >
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <div className="relative min-w-0 basis-full sm:min-w-48 sm:flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Поиск сотрудников" placeholder="Поиск по имени, роли или email..."
              className="sf-input min-h-11 w-full border pl-9 pr-3 text-sm outline-none transition-colors focus:ring-2"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <Filter className="hidden h-4 w-4 sm:block" style={{ color: 'var(--text-muted)' }} />
            <select
              aria-label="Фильтр по отделу"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="min-h-11 min-w-0 flex-1 rounded-lg border px-2 py-2 text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            >
              <option value="Все">Все отделы</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept.id} value={dept.name}>
                  {dept.name}
                </option>
              ))}
            </select>

            <select
              aria-label="Фильтр по статусу"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'Все' | EmployeeStatus)}
              className="min-h-11 min-w-0 flex-1 rounded-lg border px-2 py-2 text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            >
              <option value="Все">Все статусы</option>
              <option value="В процессе">В процессе</option>
              <option value="Завершён">Завершён</option>
              <option value="Просрочен">Просрочен</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="font-mono-kpi text-xs" style={{ color: 'var(--text-muted)' }}>
            Найдено: {filteredEmployees.length}
          </span>
          <button
            type="button"
            onClick={onOpenAssignModal}
            className="sf-btn inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            <Plus className="h-3.5 w-3.5" />
            Назначить обучение
          </button>
        </div>
      </div>

      {/* Table */}
      {filteredEmployees.length === 0 && (
        <p className="px-4 py-8 text-center text-sm text-[var(--text-secondary)] md:hidden" role="status">
          По выбранным фильтрам сотрудников нет
        </p>
      )}
      <ul aria-label="Сотрудники" className="divide-y divide-[var(--border-default)] md:hidden">
        {filteredEmployees.map(emp => (
          <li key={emp.id} className="p-3">
            <button
              type="button"
              onClick={() => onSelectEmployee(emp)}
              className="block w-full rounded-md px-2 py-2 text-left hover:bg-[var(--bg-subtle)]"
            >
              <span className="flex flex-wrap items-start justify-between gap-2">
                <span className="min-w-0">
                  <span className="block font-semibold">{emp.name}</span>
                  <span className="block text-xs text-[var(--text-secondary)]">{emp.role} · {emp.department}</span>
                </span>
                <StatusBadge status={emp.status} />
              </span>
              <span className="mt-3 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <span>Прогресс</span>
                <span aria-hidden="true" className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <span className="block h-full rounded-full bg-[var(--accent-primary)]" style={{ width: `${emp.progress}%` }} />
                </span>
                <span className="font-mono-kpi font-semibold">{emp.progress}%</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr
              className="border-b text-[11px] font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-secondary)',
              }}
            >
              <th scope="col" className="w-[30%] px-4 py-3">Сотрудник</th>
              <th className="hidden px-4 py-3 md:table-cell">Отдел</th>
              <th className="px-4 py-3">Статус</th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={cycleSort}
                  className="inline-flex items-center gap-1 font-semibold uppercase hover:opacity-80"
                >
                  Прогресс
                  {sortDirection === 'none' && <ArrowUpDown className="h-3.5 w-3.5" />}
                  {sortDirection === 'desc' && <ArrowDown className="h-3.5 w-3.5" />}
                  {sortDirection === 'asc' && <ArrowUp className="h-3.5 w-3.5" />}
                </button>
              </th>
              <th className="hidden px-4 py-3 xl:table-cell">Ментор</th>
              <th className="hidden px-4 py-3 text-right sm:table-cell">XP</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--border-default)' }}>
            {filteredEmployees.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
                  По заданным фильтрам сотрудники не найдены. Попробуйте сбросить поиск.
                </td>
              </tr>
            ) : (
              filteredEmployees.map((emp) => (
                <tr
                  key={emp.id}
                  onClick={() => onSelectEmployee(emp)}
                  className="cursor-pointer transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                        style={{ backgroundColor: emp.avatarColor }}
                      >
                        {emp.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="break-words text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                          <button type="button" className="text-left" onClick={event => {event.stopPropagation(); onSelectEmployee(emp);}}>{emp.name}</button>
                        </p>
                        <p className="break-words text-xs" style={{ color: 'var(--text-secondary)' }}>
                          {emp.role}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 text-sm md:table-cell" style={{ color: 'var(--text-secondary)' }}>
                    {emp.department}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={emp.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="h-2 w-20 overflow-hidden rounded-full xl:w-28"
                        style={{ backgroundColor: 'var(--bg-subtle)' }}
                      >
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${emp.progress}%`,
                            backgroundColor:
                              emp.status === 'Просрочен'
                                ? '#EF4444'
                                : emp.status === 'Завершён'
                                ? '#10B981'
                                : 'var(--accent-primary)',
                          }}
                        />
                      </div>
                      <span className="font-mono-kpi text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {emp.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 text-sm xl:table-cell" style={{ color: 'var(--text-secondary)' }}>
                    {emp.mentor}
                  </td>
                  <td className="font-mono-kpi hidden px-4 py-3 text-right text-xs font-semibold sm:table-cell" style={{ color: 'var(--text-primary)' }}>
                    {emp.xp.toLocaleString('ru-RU')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
