import React, { useState } from 'react';
import { SlidersHorizontal, X, Sun, Moon, UserCheck, Briefcase } from 'lucide-react';
import { type EdgeState, useAppState } from '../context/AppStateContext';

const EDGE_STATES: { value: EdgeState; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

export const DevPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme, role, setRole, edgeState, setEdgeState } = useAppState();

  return (
    <div className="no-print fixed bottom-20 right-4 z-40 lg:bottom-5 lg:right-5">
      {isOpen ? (
        <div
          className="w-72 rounded-xl border p-4 transition-all"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-md text-white"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Dev-панель рекрутера
                </p>
                <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Быстрая проверка состояний
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Свернуть Dev-панель"
              className="rounded-md p-1 transition-colors hover:opacity-75"
              style={{ color: 'var(--text-secondary)' }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3">
            {/* Theme Switch */}
            <div>
              <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Тема оформления
              </p>
              <div className="grid grid-cols-2 gap-1.5 rounded-lg p-1" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className="flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-all"
                  style={{
                    backgroundColor: theme === 'light' ? 'var(--bg-surface)' : 'transparent',
                    color: theme === 'light' ? 'var(--text-primary)' : 'var(--text-secondary)',
                    boxShadow: theme === 'light' ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  <Sun className="h-3.5 w-3.5" />
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className="flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-all"
                  style={{
                    backgroundColor: theme === 'dark' ? 'var(--bg-surface)' : 'transparent',
                    color: theme === 'dark' ? 'var(--text-primary)' : 'var(--text-secondary)',
                    boxShadow: theme === 'dark' ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  <Moon className="h-3.5 w-3.5" />
                  Dark
                </button>
              </div>
            </div>

            {/* Role Switch */}
            <div>
              <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Роль пользователя
              </p>
              <div className="grid grid-cols-2 gap-1.5 rounded-lg p-1" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                <button
                  type="button"
                  onClick={() => setRole('manager')}
                  className="flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-all"
                  style={{
                    backgroundColor: role === 'manager' ? 'var(--bg-surface)' : 'transparent',
                    color: role === 'manager' ? 'var(--text-primary)' : 'var(--text-secondary)',
                    boxShadow: role === 'manager' ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  Руководитель
                </button>
                <button
                  type="button"
                  onClick={() => setRole('employee')}
                  className="flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-all"
                  style={{
                    backgroundColor: role === 'employee' ? 'var(--bg-surface)' : 'transparent',
                    color: role === 'employee' ? 'var(--text-primary)' : 'var(--text-secondary)',
                    boxShadow: role === 'employee' ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  Сотрудник
                </button>
              </div>
            </div>

            {/* Edge States */}
            <div>
              <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Состояние экрана
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {EDGE_STATES.map((item) => {
                  const active = edgeState === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setEdgeState(item.value)}
                      className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all"
                      style={{
                        borderColor: active ? 'var(--accent-primary)' : 'var(--border-default)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                        color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
          style={{
            backgroundColor: 'var(--accent-primary)',
            borderColor: 'rgba(255,255,255,0.18)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Dev-панель</span>
        </button>
      )}
    </div>
  );
};
