import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { type EdgeState, useAppState } from '../context/appState';

const EDGE_STATES: { value: EdgeState; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

const choiceClass = 'min-h-11 rounded-md border border-[var(--border-default)] px-3 text-xs font-medium hover:bg-[var(--bg-subtle)] aria-pressed:border-[var(--accent-ink)] aria-pressed:bg-[var(--accent-soft)] aria-pressed:text-[var(--accent-ink)]';

export function DevPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme, role, setRole, edgeState, setEdgeState } = useAppState();

  return (
    <aside aria-label="Инструменты ревьюера" className="no-print border-b border-[var(--border-default)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6">
        <button
          type="button"
          aria-label={isOpen ? 'Свернуть Dev-панель' : 'Dev-панель'}
          aria-expanded={isOpen}
          aria-controls="review-controls"
          onClick={() => setIsOpen(open => !open)}
          className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
        >
          <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
          Режим ревьюера
        </button>
        <div id="review-controls" hidden={!isOpen} className="pb-3">
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <fieldset>
              <legend className="mb-1 text-xs text-[var(--text-secondary)]">Тема</legend>
              <div className="flex flex-wrap gap-1">
                <button type="button" className={choiceClass} aria-pressed={theme === 'light'} onClick={() => setTheme('light')}>Light</button>
                <button type="button" className={choiceClass} aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}>Dark</button>
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-1 text-xs text-[var(--text-secondary)]">Роль</legend>
              <div className="flex flex-wrap gap-1">
                <button type="button" className={choiceClass} aria-pressed={role === 'manager'} onClick={() => setRole('manager')}>Руководитель</button>
                <button type="button" className={choiceClass} aria-pressed={role === 'employee'} onClick={() => setRole('employee')}>Сотрудник</button>
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-1 text-xs text-[var(--text-secondary)]">Состояние экрана</legend>
              <div className="flex flex-wrap gap-1">
                {EDGE_STATES.map(({ value, label }) => (
                  <button type="button" key={value} className={choiceClass} aria-pressed={edgeState === value} onClick={() => setEdgeState(value)}>{label}</button>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      </div>
    </aside>
  );
}
