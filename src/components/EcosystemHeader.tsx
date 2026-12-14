import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Layers, Sparkles, Sun, Moon } from 'lucide-react';
import { useAppState } from '../context/appState';

const ECOSYSTEM_LINKS = [
  { to: '/', label: 'Обзор', shortLabel: 'Обзор', end: true },
  { to: '/app', label: 'Продукт', shortLabel: 'Продукт', end: false },
  { to: '/system', label: 'Дизайн-система', shortLabel: 'Система', end: true },
  { to: '/pitch', label: 'Питч', shortLabel: 'Питч', end: true },
];

export const EcosystemHeader: React.FC = () => {
  const { theme, toggleTheme, role } = useAppState();
  const isProduct = useLocation().pathname.replace(/\/$/, '') === '/app';

  return (
    <header
      className="no-print sticky top-0 z-40 h-12 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 88%, transparent)',
        borderColor: 'var(--border-default)',
      }}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-6">
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <NavLink aria-label="SkillFlow · открыть продукт" to="/app" className="flex items-center gap-1.5 font-semibold tracking-tight sm:gap-2">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white shadow-sm"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="hidden text-sm font-bold sm:inline" style={{ color: 'var(--text-primary)' }}>
              SkillFlow
            </span>
          </NavLink>
          <span
            className="hidden rounded-full px-2 py-0.5 text-[11px] font-medium lg:inline-flex"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-ink)',
            }}
          >
            B2B EdTech
          </span>
        </div>

        {isProduct ? (
          <nav aria-label="Портфолио">
            <NavLink to="/" className="inline-flex min-h-11 items-center rounded-md px-3 text-xs font-semibold hover:bg-[var(--bg-subtle)]">
              Портфолио
            </NavLink>
          </nav>
        ) : <nav
          aria-label="Навигация по портфолио"
          className="flex min-w-0 items-center gap-0.5 rounded-lg p-1 sm:gap-1"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
        >
          {ECOSYSTEM_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `inline-flex min-h-9 items-center whitespace-nowrap rounded-md px-1.5 py-1 sm:px-2 text-[11px] font-medium transition-all sm:px-2.5 sm:text-xs ${
                  isActive ? 'shadow-sm' : 'hover:opacity-80'
                }`
              }
              style={({ isActive }) => ({
                backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
              })}
            >
              <span className="sm:hidden">{item.shortLabel}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </NavLink>
          ))}
        </nav>}

        <div className="flex items-center gap-2">
          <span
            className="hidden items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-medium lg:inline-flex"
            style={{
              borderColor: 'var(--border-default)',
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <Layers className="h-3.5 w-3.5" style={{ color: 'var(--accent-ink)' }} />
            {role === 'manager' ? 'Руководитель' : 'Сотрудник'}
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:opacity-80"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
