import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flame,
  Maximize2,
  Minimize2,
  Printer,
  Sparkles,
  TrendingUp,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ACCENT_PRESETS, useAppState } from '../../context/AppStateContext';

interface SlideMeta {
  id: number;
  shortTitle: string;
  render: (accentHex: string) => React.ReactNode;
}

const CASE_STUDY_CHART_DATA = [
  { week: 'Нед 1', before: 18, after: 42 },
  { week: 'Нед 2', before: 31, after: 68 },
  { week: 'Нед 3', before: 45, after: 86 },
  { week: 'Нед 4', before: 56, after: 94 },
];

const SLIDES: SlideMeta[] = [
  {
    id: 1,
    shortTitle: 'Титульный',
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span
            className="sf-badge inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            B2B EdTech & HR-Tech Platform
          </span>
          <span className="font-mono-kpi text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            2026 • Коммерческое предложение
          </span>
        </div>

        <div className="my-auto max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl" style={{ color: 'var(--text-primary)' }}>
            SkillFlow — платформа управляемого онбординга и развития команд
          </h2>
          <p className="text-sm leading-relaxed sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
            Выводим новых сотрудников на плановую эффективность в 2 раза быстрее, снижаем текучесть на испытательном сроке и экономим до 18 часов работы руководителей в месяц.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 border-t pt-4" style={{ borderColor: 'var(--border-default)' }}>
          <div>
            <p className="font-mono-kpi text-lg font-bold sm:text-2xl" style={{ color: 'var(--accent-primary)' }}>-38%</p>
            <p className="text-[11px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>Текучесть на испытательном</p>
          </div>
          <div>
            <p className="font-mono-kpi text-lg font-bold sm:text-2xl" style={{ color: 'var(--accent-primary)' }}>19 дн.</p>
            <p className="text-[11px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>Средний срок адаптации</p>
          </div>
          <div>
            <p className="font-mono-kpi text-lg font-bold sm:text-2xl" style={{ color: 'var(--accent-primary)' }}>14 дней</p>
            <p className="text-[11px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>Запуск пилота под ключ</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    shortTitle: 'Проблема',
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            02 / Проблема бизнеса
          </span>
          <h2 className="mt-1 text-xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Цена хаотичного онбординга и ранней текучести
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { val: '28%', label: 'новичков уходят в первые 90 дней из-за отсутствия понятного плана' },
            { val: '420 000 ₽', label: 'средняя стоимость замены одного B2B-менеджера или разработчика' },
            { val: '22 ч/мес', label: 'теряет тимлид на повторные объяснения в чатах и звонках' },
          ].map((item) => (
            <div
              key={item.val}
              className="border p-4"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
              }}
            >
              <p className="font-mono-kpi text-2xl font-bold sm:text-3xl" style={{ color: 'var(--status-danger-text)' }}>
                {item.val}
              </p>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div
          className="border p-3.5 text-xs sm:text-sm"
          style={{
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--status-danger-bg)',
            borderColor: 'var(--status-danger-border)',
            color: 'var(--status-danger-text)',
          }}
        >
          Без единой системы HR и руководитель узнают о проблемах новичка слишком поздно — на exit-интервью.
        </div>
      </div>
    ),
  },
  {
    id: 3,
    shortTitle: 'Решение',
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            03 / Решение
          </span>
          <h2 className="mt-1 text-xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Единая экосистема от первого дня новичка до аналитики HRD
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              step: 'Шаг 1',
              title: 'Автоматический трек',
              desc: 'Сотрудник в первый день получает персональный план курсов, регламентов и встреч по роли.',
            },
            {
              step: 'Шаг 2',
              title: 'Микро-уроки и квизы',
              desc: 'Короткие модули по 10–15 минут с мгновенной проверкой знаний, стриками и XP.',
            },
            {
              step: 'Шаг 3',
              title: 'Радар рисков для лида',
              desc: 'Дашборд подсвечивает просрочки по отделам и позволяет вовремя подключить ментора.',
            },
          ].map((card) => (
            <div
              key={card.step}
              className="border p-4"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
              }}
            >
              <span
                className="sf-badge inline-block px-2 py-0.5 text-[11px] font-semibold"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}
              >
                {card.step}
              </span>
              <h3 className="mt-2.5 text-sm font-bold sm:text-base" style={{ color: 'var(--text-primary)' }}>
                {card.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Совместимо с корпоративными базами знаний, HRIS и мессенджерами команды.
        </p>
      </div>
    ),
  },
  {
    id: 4,
    shortTitle: 'UX и архитектура',
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            04 / UX-подход и архитектура
          </span>
          <h2 className="mt-1 text-xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Дизайн-система, снижающая когнитивную нагрузку
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              title: 'Ролевая изоляция интерфейса',
              desc: 'Руководитель видит KPI, отделы и таблицу рисков. Сотрудник — только свой план, стрик и текущий урок.',
            },
            {
              title: 'Токенизированная UI-система',
              desc: 'Единые CSS-переменные Light/Dark, адаптивная плотность и строгий контроль контраста WCAG AA/AAA.',
            },
            {
              title: 'Предсказуемые Edge States',
              desc: 'Продуманные скелетоны загрузки, информативные empty states и безопасная обработка ошибок.',
            },
            {
              title: 'Mobile-first без компромиссов',
              desc: 'Полноценное прохождение уроков и проверка статусов с телефона (390px) с нижней навигацией.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="border p-4"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
              }}
            >
              <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 5,
    shortTitle: 'Кабинет лида',
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            05 / Интерфейс руководителя
          </span>
          <h2 className="mt-1 text-xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Контроль прогресса отделов в одном окне
          </h2>
        </div>

        <div
          className="grid grid-cols-1 gap-4 border p-4 sm:grid-cols-12"
          style={{
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-default)',
          }}
        >
          <div className="space-y-3 sm:col-span-7">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="border p-3" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}>
                <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>Средний прогресс</p>
                <p className="font-mono-kpi text-xl font-bold" style={{ color: 'var(--accent-primary)' }}>84%</p>
              </div>
              <div className="border p-3" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}>
                <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>Активные сотрудники</p>
                <p className="font-mono-kpi text-xl font-bold" style={{ color: 'var(--text-primary)' }}>136</p>
              </div>
            </div>
            <div className="space-y-2 border p-3" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}>
              {[
                { name: 'Продукт и дизайн', pct: 91 },
                { name: 'Разработка', pct: 86 },
                { name: 'Продажи B2B', pct: 68 },
              ].map((d) => (
                <div key={d.name} className="flex items-center gap-3 text-xs">
                  <span className="w-32 truncate" style={{ color: 'var(--text-primary)' }}>{d.name}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                    <div className="h-full rounded-full" style={{ width: `${d.pct}%`, backgroundColor: 'var(--accent-primary)' }} />
                  </div>
                  <span className="font-mono-kpi w-9 text-right font-semibold" style={{ color: 'var(--text-primary)' }}>{d.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between border p-3.5 sm:col-span-5" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}>
            <div>
              <p className="text-xs font-bold" style={{ color: 'var(--status-danger-text)' }}>
                Блок «Требуют внимания»
              </p>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                Автоматический фильтр сотрудников с просроченными курсами и слайдовер с историей обучения.
              </p>
            </div>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex items-center justify-between rounded-md px-2.5 py-1.5" style={{ backgroundColor: 'var(--status-danger-bg)', color: 'var(--status-danger-text)' }}>
                <span>Мария Волкова</span>
                <span className="font-mono-kpi font-bold">34%</span>
              </div>
              <div className="flex items-center justify-between rounded-md px-2.5 py-1.5" style={{ backgroundColor: 'var(--status-danger-bg)', color: 'var(--status-danger-text)' }}>
                <span>Владислав Тихонов</span>
                <span className="font-mono-kpi font-bold">29%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    shortTitle: 'Сценарий сотрудника',
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            06 / Сценарий сотрудника
          </span>
          <h2 className="mt-1 text-xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Вовлекающее микрообучение вместо скучных PDF
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="border p-4" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-default)' }}>
            <Flame className="h-6 w-6 text-amber-500" />
            <h3 className="mt-2.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Учебные стрики</h3>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Ежедневная привычка по 15 минут формирует системное знание продукта и процессов.
            </p>
          </div>
          <div className="border p-4" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-default)' }}>
            <Trophy className="h-6 w-6" style={{ color: 'var(--accent-primary)' }} />
            <h3 className="mt-2.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>XP и бейджи</h3>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Достижения за быстрый старт и сдачу 152-ФЗ на 95%+ повышают доходимость до 89%.
            </p>
          </div>
          <div className="border p-4" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-default)' }}>
            <Users className="h-6 w-6 text-emerald-500" />
            <h3 className="mt-2.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Мгновенные квизы</h3>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Проверка знаний с объяснением каждого ответа и автоматическим зачётом в профиль.
            </p>
          </div>
        </div>

        <div
          className="flex items-center justify-between border px-4 py-3 text-xs"
          style={{
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-primary)',
            color: 'var(--text-primary)',
          }}
        >
          <span className="font-semibold">Средняя оценка удовлетворённости новичков (CSAT)</span>
          <span className="font-mono-kpi text-base font-bold" style={{ color: 'var(--accent-primary)' }}>4.8 / 5.0</span>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    shortTitle: 'Кейс До / После',
    render: (accentHex) => (
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            07 / Кейс внедрения (IT-компания, 180 сотрудников)
          </span>
          <h2 className="mt-1 text-xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Рост скорости адаптации за первый квартал
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="overflow-hidden border lg:col-span-5" style={{ borderRadius: 'var(--radius-md)', borderColor: 'var(--border-default)' }}>
            <table className="w-full text-left text-xs">
              <thead style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
                <tr>
                  <th className="px-3 py-2">Метрика</th>
                  <th className="px-3 py-2">До</th>
                  <th className="px-3 py-2">После</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border-default)' }}>
                <tr>
                  <td className="px-3 py-2.5" style={{ color: 'var(--text-primary)' }}>Срок адаптации</td>
                  <td className="font-mono-kpi px-3 py-2.5" style={{ color: 'var(--text-muted)' }}>34 дн.</td>
                  <td className="font-mono-kpi px-3 py-2.5 font-bold" style={{ color: 'var(--status-success-text)' }}>18 дн.</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5" style={{ color: 'var(--text-primary)' }}>Завершение курсов</td>
                  <td className="font-mono-kpi px-3 py-2.5" style={{ color: 'var(--text-muted)' }}>54%</td>
                  <td className="font-mono-kpi px-3 py-2.5 font-bold" style={{ color: 'var(--status-success-text)' }}>91%</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5" style={{ color: 'var(--text-primary)' }}>Текучесть до 3 мес.</td>
                  <td className="font-mono-kpi px-3 py-2.5" style={{ color: 'var(--text-muted)' }}>24%</td>
                  <td className="font-mono-kpi px-3 py-2.5 font-bold" style={{ color: 'var(--status-success-text)' }}>14%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div
            className="h-44 border p-3 lg:col-span-7"
            style={{
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-default)',
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CASE_STUDY_CHART_DATA} margin={{ top: 6, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" vertical={false} />
                <XAxis dataKey="week" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} unit="%" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-default)',
                    borderRadius: '8px',
                    fontSize: '11px',
                  }}
                />
                <Area type="monotone" dataKey="before" name="До SkillFlow" stroke="#94A3B8" fill="#94A3B8" fillOpacity={0.12} strokeWidth={2} />
                <Area type="monotone" dataKey="after" name="После SkillFlow" stroke={accentHex} fill={accentHex} fillOpacity={0.24} strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    shortTitle: 'Конкуренты',
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            08 / Сравнение с альтернативами
          </span>
          <h2 className="mt-1 text-xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Почему команды переходят на SkillFlow
          </h2>
        </div>

        <div className="overflow-x-auto border" style={{ borderRadius: 'var(--radius-md)', borderColor: 'var(--border-default)' }}>
          <table className="w-full text-left text-xs">
            <thead style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
              <tr>
                <th className="px-3 py-2.5">Возможность</th>
                <th className="px-3 py-2.5 font-bold" style={{ color: 'var(--accent-primary)' }}>SkillFlow</th>
                <th className="px-3 py-2.5">Классические LMS</th>
                <th className="px-3 py-2.5">Таблицы и чаты</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border-default)' }}>
              {[
                ['Запуск за 14 дней без IT-интеграторов', true, false, true],
                ['Аналитика по отделам и рискам просрочки', true, true, false],
                ['Геймификация (стрики, XP, бейджи)', true, false, false],
                ['Современный UX Light/Dark + Mobile', true, false, false],
                ['Калькулятор ROI и прозрачные SLA', true, false, false],
              ].map(([label, sf, lms, sheets]) => (
                <tr key={String(label)}>
                  <td className="px-3 py-2.5 font-medium" style={{ color: 'var(--text-primary)' }}>{label}</td>
                  <td className="px-3 py-2.5">
                    {sf ? <Check className="h-4 w-4 text-emerald-500" /> : <X className="h-4 w-4 text-slate-400" />}
                  </td>
                  <td className="px-3 py-2.5">
                    {lms ? <Check className="h-4 w-4 text-emerald-500" /> : <X className="h-4 w-4 text-slate-400" />}
                  </td>
                  <td className="px-3 py-2.5">
                    {sheets ? <Check className="h-4 w-4 text-emerald-500" /> : <X className="h-4 w-4 text-slate-400" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 9,
    shortTitle: 'Дорожная карта',
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            09 / Дорожная карта запуска
          </span>
          <h2 className="mt-1 text-xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Запуск пилота за 14 дней — 4 понятных этапа
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          {[
            { days: 'Дни 1–3', title: 'Аудит и структура', result: 'Карта ролей, 6 отделов и цели адаптации' },
            { days: 'Дни 4–7', title: 'Сборка треков', result: 'Импорт регламентов и 8 стартовых курсов' },
            { days: 'Дни 8–10', title: 'Пилот на отделе', result: 'Онбординг первой когорты 15–20 человек' },
            { days: 'Дни 11–14', title: 'Масштабирование', result: 'Отчёт по ROI и подключение всей компании' },
          ].map((stage) => (
            <div
              key={stage.days}
              className="flex flex-col justify-between border p-4"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
              }}
            >
              <div>
                <span
                  className="font-mono-kpi sf-badge inline-block px-2 py-0.5 text-[11px] font-bold"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}
                >
                  {stage.days}
                </span>
                <h3 className="mt-2.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {stage.title}
                </h3>
              </div>
              <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                {stage.result}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 10,
    shortTitle: 'Тарифы и контакт',
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            10 / Тарифы и старт пилота
          </span>
          <h2 className="mt-1 text-xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Готовы ускорить онбординг вашей команды?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { name: 'Старт', price: '19 920 ₽/мес', note: 'До 50 сотрудников' },
            { name: 'Бизнес', price: '43 920 ₽/мес', note: 'До 300 сотрудников · Хит' },
            { name: 'Enterprise', price: '95 200 ₽/мес', note: 'Безлимит + SSO и 152-ФЗ' },
          ].map((tier) => (
            <div
              key={tier.name}
              className="border p-4"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
              }}
            >
              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{tier.name}</p>
              <p className="font-mono-kpi mt-1 text-xl font-bold" style={{ color: 'var(--accent-primary)' }}>{tier.price}</p>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>{tier.note}</p>
            </div>
          ))}
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 border p-4 text-xs"
          style={{
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-primary)',
          }}
        >
          <div>
            <p className="font-bold" style={{ color: 'var(--text-primary)' }}>
              Запустите 14-дневный пилот бесплатно
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              hello@skillflow.ru · t.me/skillflow_b2b · +7 (495) 120-44-80
            </p>
          </div>
          <span
            className="sf-btn inline-flex items-center gap-1.5 font-semibold text-white"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            skillflow.ru/app
          </span>
        </div>
      </div>
    ),
  },
];

export const PitchDeckTab: React.FC = () => {
  const { accent } = useAppState();
  const accentHex = ACCENT_PRESETS[accent].hex;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const goPrev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const goNext = () => setCurrentIndex((i) => Math.min(SLIDES.length - 1, i + 1));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(SLIDES.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback if fullscreen API is blocked in embedded view
      setIsFullscreen((v) => !v);
    }
  };

  const activeSlide = SLIDES[currentIndex];

  return (
    <>
      <div className="no-print space-y-4">
        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              aria-label="Предыдущий слайд"
              className="sf-btn inline-flex items-center gap-1.5 border text-xs font-semibold disabled:opacity-40"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Назад
            </button>
            <span className="font-mono-kpi px-2 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {currentIndex + 1} / {SLIDES.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              disabled={currentIndex === SLIDES.length - 1}
              aria-label="Следующий слайд"
              className="sf-btn inline-flex items-center gap-1.5 border text-xs font-semibold disabled:opacity-40"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            >
              Далее
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="sf-btn inline-flex items-center gap-1.5 border text-xs font-semibold transition-colors hover:opacity-80"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              {isFullscreen ? 'Свернуть' : 'На весь экран'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="sf-btn inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              <Printer className="h-3.5 w-3.5" />
              Экспорт в PDF
            </button>
          </div>
        </div>

        {/* 16:9 Slide Stage */}
        <div
          ref={stageRef}
          className="flex items-center justify-center"
          style={{
            backgroundColor: isFullscreen ? 'var(--bg-canvas)' : 'transparent',
            padding: isFullscreen ? '2rem' : '0',
          }}
        >
          <div
            className="w-full overflow-hidden border p-5 sm:aspect-[16/9] sm:p-8 lg:p-10"
            style={{
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-default)',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            {activeSlide.render(accentHex)}
          </div>
        </div>

        {/* Clickable Thumbnail Strip */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {SLIDES.map((slide, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className="flex w-36 shrink-0 flex-col justify-between border p-2.5 text-left transition-all"
                style={{
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-default)',
                }}
              >
                <span
                  className="font-mono-kpi text-[10px] font-bold"
                  style={{ color: active ? 'var(--accent-primary)' : 'var(--text-muted)' }}
                >
                  Слайд {slide.id}
                </span>
                <span
                  className="mt-1 truncate text-xs font-semibold"
                  style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                >
                  {slide.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Print-Only Container: all 10 slides on separate A4 landscape pages */}
      <div className="print-only-deck hidden">
        {SLIDES.map((slide) => (
          <div key={slide.id} className="print-slide-page">
            <div
              className="h-full w-full border p-8"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
              }}
            >
              {slide.render(accentHex)}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
