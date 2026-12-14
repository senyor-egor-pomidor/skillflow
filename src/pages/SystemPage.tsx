import tokens from '../design/tokens.json';
import {useDialog} from '../components/common/useDialog';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Code2,
  Copy,
  Moon,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sun,
  ArrowRight,
  AlertCircle,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ACCENT_PRESETS,
  type AccentPresetKey,
  DENSITY_PRESETS,
  type DensityPresetKey,
  RADIUS_PRESETS,
  type RadiusPresetKey,
  useAppState,
} from '../context/appState';
import { StatusBadge } from '../components/common/StatusBadge';
import { SkeletonBlock } from '../components/EdgeStateViews';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function getWcagLabel(ratio: number): { level: string; pass: boolean } {
  if (ratio >= 7) return { level: 'Pass AAA', pass: true };
  if (ratio >= 4.5) return { level: 'Pass AA', pass: true };
  if (ratio >= 3) return { level: 'AA Large', pass: true };
  return { level: 'Fail', pass: false };
}

interface ComponentShowcaseCardProps {
  title: string;
  description: string;
  code: string;
  children: React.ReactNode;
}

const ComponentShowcaseCard: React.FC<ComponentShowcaseCardProps> = ({
  title,
  description,
  code,
  children,
}) => {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const handleCopy = async () => {
    try {
      setCopyFailed(false);
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false); setCopyFailed(true);
    }
  };

  return (
    <div
      className="sf-card border transition-all"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-default)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            {title}
          </h3>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            {description}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCode((v) => !v)}
            className="sf-btn inline-flex items-center gap-1.5 border text-xs font-medium transition-colors hover:opacity-80"
            style={{
              backgroundColor: showCode ? 'var(--accent-soft)' : 'var(--bg-canvas)',
              borderColor: showCode ? 'var(--accent-primary)' : 'var(--border-default)',
              color: showCode ? 'var(--accent-ink)' : 'var(--text-primary)',
            }}
          >
            <Code2 className="h-3.5 w-3.5" />
            {showCode ? 'Скрыть код' : 'Показать код'}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="sf-btn inline-flex items-center gap-1.5 border text-xs font-medium transition-colors hover:opacity-80"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-default)',
              color: copied ? 'var(--status-success-text)' : 'var(--text-secondary)',
            }}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copyFailed ? 'Не удалось скопировать' : copied ? 'Скопировано' : 'Скопировать JSX'}
          </button>
        </div>
      </div>

      <div
        className="rounded-xl border p-4"
        style={{
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-default)',
        }}
      >
        {children}
      </div>

      {showCode && (
        <pre
          className="font-mono-kpi mt-3 overflow-x-auto border p-3.5 text-xs leading-relaxed"
          style={{
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-default)',
            color: 'var(--text-primary)',
          }}
        >
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
};

export const SystemPage: React.FC = () => {
  const {
    theme,
    setTheme,
    accent,
    setAccent,
    radiusPreset,
    setRadiusPreset,
    densityPreset,
    setDensityPreset,
    resetTokens,
    showToast,
  } = useAppState();

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const dialogRef = useDialog(demoModalOpen, () => setDemoModalOpen(false));

  const currentAccent = ACCENT_PRESETS[accent];
  const palette = tokens.primitive as Record<string, string>;
  const surfaceBgHex = palette[tokens.semantic[theme]['bg-surface']];
  const primaryTextHex = palette[tokens.semantic[theme]['text-primary']];
  const secondaryTextHex = palette[tokens.semantic[theme]['text-secondary']];

  const accentContrast = getContrastRatio(currentAccent.hex, '#FFFFFF');
  const primaryContrast = getContrastRatio(primaryTextHex, surfaceBgHex);
  const secondaryContrast = getContrastRatio(secondaryTextHex, surfaceBgHex);

  const accentWcag = getWcagLabel(accentContrast);
  const primaryWcag = getWcagLabel(primaryContrast);
  const secondaryWcag = getWcagLabel(secondaryContrast);

  return (
    <main className="mx-auto max-w-[1440px] space-y-8 px-4 py-6 sm:px-6 lg:py-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span
            className="sf-badge inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-ink)',
            }}
          >
            <Palette className="h-3.5 w-3.5" />
            Design System & Dev Handoff
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Интерактивная дизайн-система SkillFlow
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Меняйте токены здесь — они применяются глобально на <code className="font-mono-kpi">:root</code> и сразу обновляют <code className="font-mono-kpi">/app</code> и <code className="font-mono-kpi">/</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={resetTokens}
            className="sf-btn inline-flex items-center gap-1.5 border text-xs font-semibold transition-colors hover:opacity-80"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-default)',
              color: 'var(--text-secondary)',
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить токены
          </button>
          <Link
            to="/app"
            className="sf-btn inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            Проверить в /app
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Token Playground + Live WCAG Calculator */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Global Token Controls */}
        <div
          className="sf-card border lg:col-span-7"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            Глобальные Design Tokens
          </h2>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            Все изменения сохраняются при навигации по маршрутам экосистемы.
          </p>

          <div className="mt-5 space-y-5">
            {/* Accent Color */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Акцентный цвет (<code className="font-mono-kpi">--accent-primary</code>)
                </span>
                <span className="font-mono-kpi text-xs" style={{ color: 'var(--text-muted)' }}>
                  {currentAccent.hex}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(Object.keys(ACCENT_PRESETS) as AccentPresetKey[]).map((key) => {
                  const preset = ACCENT_PRESETS[key];
                  const active = accent === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setAccent(key)}
                      className="sf-btn flex items-center gap-2 border text-xs font-semibold transition-all"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                        borderColor: active ? preset.hex : 'var(--border-default)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full"
                        style={{ backgroundColor: preset.hex }}
                      />
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Border Radius */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Радиус скругления (<code className="font-mono-kpi">--radius-md</code>)
                </span>
                <span className="font-mono-kpi text-xs" style={{ color: 'var(--text-muted)' }}>
                  {RADIUS_PRESETS[radiusPreset].px}px
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(RADIUS_PRESETS) as RadiusPresetKey[]).map((key) => {
                  const active = radiusPreset === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setRadiusPreset(key)}
                      className="sf-btn border text-xs font-semibold transition-all"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                        borderColor: active ? 'var(--accent-primary)' : 'var(--border-default)',
                        color: active ? 'var(--accent-ink)' : 'var(--text-secondary)',
                      }}
                    >
                      {RADIUS_PRESETS[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interface Density & Theme */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Плотность (<code className="font-mono-kpi">--density-scale</code>)
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(Object.keys(DENSITY_PRESETS) as DensityPresetKey[]).map((key) => {
                    const active = densityPreset === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setDensityPreset(key)}
                        className="sf-btn border px-2 text-[11px] font-semibold transition-all"
                        style={{
                          backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                          borderColor: active ? 'var(--accent-primary)' : 'var(--border-default)',
                          color: active ? 'var(--accent-ink)' : 'var(--text-secondary)',
                        }}
                      >
                        {DENSITY_PRESETS[key].label.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Тема оформления
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    className="sf-btn flex items-center justify-center gap-1.5 border text-xs font-semibold"
                    style={{
                      backgroundColor: theme === 'light' ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                      borderColor: theme === 'light' ? 'var(--accent-primary)' : 'var(--border-default)',
                      color: theme === 'light' ? 'var(--accent-ink)' : 'var(--text-secondary)',
                    }}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    Light
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    className="sf-btn flex items-center justify-center gap-1.5 border text-xs font-semibold"
                    style={{
                      backgroundColor: theme === 'dark' ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                      borderColor: theme === 'dark' ? 'var(--accent-primary)' : 'var(--border-default)',
                      color: theme === 'dark' ? 'var(--accent-ink)' : 'var(--text-secondary)',
                    }}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    Dark
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live WCAG Contrast Calculator */}
        <div
          className="sf-card border lg:col-span-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" style={{ color: 'var(--accent-ink)' }} />
            <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              Живой калькулятор WCAG 2.1
            </h2>
          </div>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            Автоматический расчёт коэффициента контрастности для активной темы и акцента.
          </p>

          <div className="mt-4 space-y-3">
            {/* Pair 1: Accent + White */}
            <div
              className="flex items-center justify-between gap-3 border p-3"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-12 items-center justify-center text-xs font-bold text-white"
                  style={{
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: currentAccent.hex,
                  }}
                >
                  Aa
                </span>
                <div>
                  <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    #FFFFFF на {currentAccent.label}
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Кнопки и активные бейджи
                  </p>
                </div>
              </div>
              <span
                className="font-mono-kpi sf-badge px-2.5 py-1 text-xs font-bold"
                style={{
                  backgroundColor: accentWcag.pass ? 'var(--status-success-bg)' : 'var(--status-danger-bg)',
                  color: accentWcag.pass ? 'var(--status-success-text)' : 'var(--status-danger-text)',
                }}
              >
                {accentContrast.toFixed(1)}:1 • {accentWcag.level}
              </span>
            </div>

            {/* Pair 2: Primary Text on Surface */}
            <div
              className="flex items-center justify-between gap-3 border p-3"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-12 items-center justify-center border text-xs font-bold"
                  style={{
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: surfaceBgHex,
                    color: primaryTextHex,
                    borderColor: 'var(--border-default)',
                  }}
                >
                  Aa
                </span>
                <div>
                  <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Основной текст на Surface
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {primaryTextHex} / {surfaceBgHex}
                  </p>
                </div>
              </div>
              <span
                className="font-mono-kpi sf-badge px-2.5 py-1 text-xs font-bold"
                style={{
                  backgroundColor: 'var(--status-success-bg)',
                  color: 'var(--status-success-text)',
                }}
              >
                {primaryContrast.toFixed(1)}:1 • {primaryWcag.level}
              </span>
            </div>

            {/* Pair 3: Secondary Text on Surface */}
            <div
              className="flex items-center justify-between gap-3 border p-3"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-12 items-center justify-center border text-xs font-bold"
                  style={{
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: surfaceBgHex,
                    color: secondaryTextHex,
                    borderColor: 'var(--border-default)',
                  }}
                >
                  Aa
                </span>
                <div>
                  <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Вторичный текст на Surface
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {secondaryTextHex} / {surfaceBgHex}
                  </p>
                </div>
              </div>
              <span
                className="font-mono-kpi sf-badge px-2.5 py-1 text-xs font-bold"
                style={{
                  backgroundColor: secondaryWcag.pass ? 'var(--status-success-bg)' : 'var(--status-warning-bg)',
                  color: secondaryWcag.pass ? 'var(--status-success-text)' : 'var(--status-warning-text)',
                }}
              >
                {secondaryContrast.toFixed(1)}:1 • {secondaryWcag.level}
              </span>
            </div>
          </div>
        </div>
      </div>

      <section className="sf-card grid gap-6 border border-[var(--border-default)] bg-[var(--bg-surface)] md:grid-cols-2">
        <div>
          <h2 className="mb-3 font-bold">Типографика</h2>
          {Object.entries(tokens.typeScale).map(([name, size]) => (
            <div key={name} className="flex items-baseline justify-between gap-2">
              <span style={{ fontSize: size }}>Обучение</span>
              <code className="font-mono-kpi text-xs">{name} · {size}</code>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <h2 className="font-bold">Сетка и отступы</h2>
          <p className="text-sm">Базовый шаг {tokens.spacing.unit}. Карточки витрины переходят в две колонки от {tokens.breakpoints.lg}.</p>
          {[1, 2, 3, 4, 6, 8].map(step => (
            <div key={step} className="flex items-center gap-3 text-xs">
              <code className="w-10">× {step}</code>
              <span className="h-3 rounded-sm bg-[var(--accent-primary)]" style={{width: 'calc(var(--spacing) * ' + step + ')'}} />
            </div>
          ))}
          <p className="text-sm">Радиус и плотность карточек зависят от выбранных настроек.</p>
        </div>
      </section>

      {/* Component Showcase Grid */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Витрина UI-компонентов (States & Dev Handoff)
          </h2>
          <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            Все состояния: Default, Hover, Focus, Disabled, Error — с готовым JSX-кодом.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* 1. Button */}
          <ComponentShowcaseCard
            title="Button"
            description="Состояния: Default, Hover, Focus, Disabled, Error"
            code={`<button
  type="button"
  className="sf-btn text-xs font-semibold text-white"
  style={{ backgroundColor: 'var(--accent-primary)' }}
>
  Назначить обучение
</button>`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                className="sf-btn text-xs font-semibold text-white"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                Default
              </button>
              <button
                type="button"
                className="sf-btn text-xs font-semibold text-white"
                style={{ backgroundColor: 'var(--accent-hover)' }}
              >
                Hover
              </button>
              <button
                type="button"
                className="sf-btn text-xs font-semibold text-white ring-2 ring-offset-2"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  outlineColor: 'var(--accent-primary)',
                }}
              >
                Focus
              </button>
              <button
                type="button"
                disabled
                className="sf-btn cursor-not-allowed text-xs font-semibold text-white opacity-45"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                Disabled
              </button>
              <button
                type="button"
                className="sf-btn border text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--status-danger-bg)',
                  borderColor: 'var(--status-danger-border)',
                  color: 'var(--status-danger-text)',
                }}
              >
                Error
              </button>
            </div>
          </ComponentShowcaseCard>

          {/* 2. Input */}
          <ComponentShowcaseCard
            title="Input"
            description="Состояния: Default, Focus, Disabled, Error"
            code={`<input
  type="text"
  placeholder="Поиск по имени..."
  className="sf-input w-full border text-sm"
  style={{
    backgroundColor: 'var(--bg-canvas)',
    borderColor: 'var(--border-default)',
  }}
/>`}
          >
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                defaultValue="Алексей Смирнов"
                aria-label="Input Default"
                className="sf-input w-full border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-default)',
                  color: 'var(--text-primary)',
                }}
              />
              <input
                type="text"
                defaultValue="Фокус на поле"
                aria-label="Input Focus"
                className="sf-input w-full border text-xs outline-none ring-2"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--accent-primary)',
                  color: 'var(--text-primary)',
                }}
              />
              <input
                type="text"
                disabled
                defaultValue="Поле заблокировано"
                aria-label="Input Disabled"
                className="sf-input w-full cursor-not-allowed border text-xs opacity-50"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-default)',
                  color: 'var(--text-muted)',
                }}
              />
              <div>
                <input
                  type="text"
                  defaultValue="Неверный формат"
                  aria-label="Input Error"
                  className="sf-input w-full border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--status-danger-bg)',
                    borderColor: '#EF4444',
                    color: 'var(--text-primary)',
                  }}
                />
                <p className="mt-1 text-[11px]" style={{ color: 'var(--status-danger-text)' }}>
                  Обязательное поле
                </p>
              </div>
            </div>
          </ComponentShowcaseCard>

          {/* 3. Select */}
          <ComponentShowcaseCard
            title="Select"
            description="Выбор отдела или статуса с поддержкой Error и Disabled"
            code={`<select
  className="sf-input border text-sm"
  style={{ borderColor: 'var(--border-default)' }}
>
  <option>Разработка</option>
  <option>Продажи B2B</option>
</select>`}
          >
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <select
                aria-label="Select Default"
                className="sf-input border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-default)',
                  color: 'var(--text-primary)',
                }}
              >
                <option>Разработка</option>
                <option>Продажи B2B</option>
              </select>
              <select
                aria-label="Select Disabled"
                disabled
                className="sf-input cursor-not-allowed border text-xs opacity-50"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-default)',
                  color: 'var(--text-muted)',
                }}
              >
                <option>Disabled</option>
              </select>
              <select
                aria-label="Select Error"
                className="sf-input border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--status-danger-bg)',
                  borderColor: '#EF4444',
                  color: 'var(--text-primary)',
                }}
              >
                <option>Ошибка выбора</option>
              </select>
            </div>
          </ComponentShowcaseCard>

          {/* 4. Badge */}
          <ComponentShowcaseCard
            title="Badge"
            description="Статусы онбординга и акцентные метки"
            code={`<StatusBadge status="В процессе" />
<StatusBadge status="Завершён" />
<StatusBadge status="Просрочен" />`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge status="В процессе" />
              <StatusBadge status="Завершён" />
              <StatusBadge status="Просрочен" />
              <span
                className="sf-badge inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent-ink)',
                }}
              >
                <Sparkles className="h-3 w-3" />
                Новый курс
              </span>
            </div>
          </ComponentShowcaseCard>

          {/* 5. Card */}
          <ComponentShowcaseCard
            title="Card"
            description="Контейнер KPI и курсов с токенами радиуса и плотности"
            code={`<div className="sf-card border" style={{ backgroundColor: 'var(--bg-surface)' }}>
  <p className="text-xs">Средний прогресс</p>
  <p className="font-mono-kpi mt-2 text-2xl font-bold">84%</p>
</div>`}
          >
            <div
              className="sf-card border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  Средний прогресс онбординга
                </span>
                <StatusBadge status="Завершён" />
              </div>
              <p className="font-mono-kpi mt-2 text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                84%
              </p>
            </div>
          </ComponentShowcaseCard>

          {/* 6. Modal & Toast */}
          <ComponentShowcaseCard
            title="Modal & Toast"
            description="Интерактивное открытие модального окна и тост-уведомления"
            code={`showToast('Токен обновлён', 'Изменения применены глобально');`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="sf-btn text-xs font-semibold text-white"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                Открыть превью Modal
              </button>
              <button
                type="button"
                onClick={() =>
                  showToast('Тост-уведомление работает', 'Используются актуальные Design Tokens.')
                }
                className="sf-btn border text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-default)',
                  color: 'var(--text-primary)',
                }}
              >
                Показать Toast
              </button>
            </div>
          </ComponentShowcaseCard>

          {/* 7. Skeleton */}
          <ComponentShowcaseCard
            title="Skeleton"
            description="Состояние загрузки (Loading Edge State)"
            code={`<div className="space-y-2">
  <SkeletonBlock className="h-4 w-40" />
  <SkeletonBlock className="h-3 w-24" />
</div>`}
          >
            <div className="flex items-center gap-3">
              <SkeletonBlock className="h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <SkeletonBlock className="h-4 w-48" />
                <SkeletonBlock className="h-3 w-32" />
              </div>
              <SkeletonBlock className="h-6 w-20 rounded-full" />
            </div>
          </ComponentShowcaseCard>

          {/* 8. Table Row */}
          <ComponentShowcaseCard
            title="Table Row"
            description="Строка таблицы сотрудников с hover и прогресс-баром"
            code={`<tr className="hover:bg-black/[0.02]">
  <td className="sf-cell">Алексей Смирнов</td>
  <td className="sf-cell"><StatusBadge status="В процессе" /></td>
</tr>`}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-3 border px-4 py-2.5"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  АС
                </span>
                <div>
                  <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Алексей Смирнов
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                    Разработка
                  </p>
                </div>
              </div>
              <StatusBadge status="В процессе" />
              <span className="font-mono-kpi text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                78%
              </span>
            </div>
          </ComponentShowcaseCard>
        </div>
      </div>

      {/* Preview Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45" onClick={() => setDemoModalOpen(false)} />
          <div
            ref={dialogRef}
        tabIndex={-1}
        role="dialog" aria-label="Пример диалогового окна"
            aria-modal="true"
            className="sf-card relative z-10 w-full max-w-md border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-default)',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" style={{ color: 'var(--accent-ink)' }} />
                <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  Превью модального окна
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                aria-label="Закрыть превью"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Модальное окно наследует текущие <code className="font-mono-kpi">--radius-md</code>, <code className="font-mono-kpi">--density-scale</code> и акцентный цвет <code className="font-mono-kpi">--accent-primary</code>.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="sf-btn text-xs font-semibold text-white"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                Понятно
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
