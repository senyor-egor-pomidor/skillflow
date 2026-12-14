import React, { useState } from 'react';
import { Grid, Sparkles, ArrowRight, Flame, CheckCircle2, AlertTriangle } from 'lucide-react';

const GridOverlay: React.FC<{ visible: boolean }> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 p-4"
      style={{ border: '1px dashed rgba(79, 70, 229, 0.55)' }}
    >
      <div className="grid h-full w-full grid-cols-6 gap-2">
        {[0, 1, 2, 3, 4, 5].map((col) => (
          <div
            key={col}
            className="h-full border-x"
            style={{
              backgroundColor: 'rgba(79, 70, 229, 0.07)',
              borderColor: 'rgba(79, 70, 229, 0.28)',
            }}
          />
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed"
        style={{ borderColor: 'rgba(236, 72, 153, 0.45)' }}
      />
    </div>
  );
};

interface RationaleCardProps {
  goal: string;
  audience: string;
  hierarchy: string;
}

const RationaleCard: React.FC<RationaleCardProps> = ({ goal, audience, hierarchy }) => (
  <div
    className="border p-3.5 text-xs"
    style={{
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'var(--bg-surface)',
      borderColor: 'var(--border-default)',
    }}
  >
    <p className="font-bold" style={{ color: 'var(--text-primary)' }}>
      Дизайн-обоснование
    </p>
    <div className="mt-2 space-y-1.5" style={{ color: 'var(--text-secondary)' }}>
      <p>
        <strong style={{ color: 'var(--text-primary)' }}>Цель креатива:</strong> {goal}
      </p>
      <p>
        <strong style={{ color: 'var(--text-primary)' }}>Целевая аудитория:</strong> {audience}
      </p>
      <p>
        <strong style={{ color: 'var(--text-primary)' }}>Визуальная иерархия и CTR:</strong> {hierarchy}
      </p>
    </div>
  </div>
);

const CAROUSEL_SLIDES = [
  {
    step: '01 / 04',
    tag: 'Причина №1',
    title: 'Нет понятного плана на первые 14 дней',
    body: 'Новичок тратит первую неделю на поиск ссылок и чатов вместо погружения в продукт.',
    fix: 'Решение SkillFlow: назначение курса со сроком.',
  },
  {
    step: '02 / 04',
    tag: 'Причина №2',
    title: 'Руководитель перегружен и не даёт фидбек',
    body: 'Тимлид отвечает на одни и те же вопросы 5 раз, а прогресс остаётся невидимым.',
    fix: 'Решение SkillFlow: дашборд рисков и авто-проверка квизов.',
  },
  {
    step: '03 / 04',
    tag: 'Причина №3',
    title: 'Скучные 60-страничные PDF-регламенты',
    body: 'Длинную инструкцию сложно использовать как пошаговый план.',
    fix: 'Решение SkillFlow: микро-уроки по 10 минут + стрики и XP.',
  },
  {
    step: '04 / 04',
    tag: 'Причина №4',
    title: 'Ошибки выявляются слишком поздно',
    body: 'О том, что сотрудник не усвоил стандарты, узнают только через месяц.',
    fix: 'Соберите пилотный маршрут адаптации.',
  },
];

export const MediaPackTab: React.FC = () => {
  const [showGrid, setShowGrid] = useState(false);

  return (
    <div className="space-y-10"><p>Рекламные концепты · показатели и коммерческие сценарии условны.</p>
      {/* Top Bar with Grid Overlay Toggle */}
      <div
        className="sf-card flex flex-col justify-between gap-3 border sm:flex-row sm:items-center"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
        }}
      >
        <div>
          <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            Медиа-пак и маркетинг-креативы
          </h2>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            Рекламные форматы 1200×628, 1080×1080, 1080×1920 и карусель 1080×1350 на базе токенов SkillFlow
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowGrid((v) => !v)}
          aria-pressed={showGrid}
          className="sf-btn inline-flex items-center gap-2 border text-xs font-semibold transition-all"
          style={{
            backgroundColor: showGrid ? 'var(--accent-primary)' : 'var(--bg-canvas)',
            borderColor: showGrid ? 'var(--accent-primary)' : 'var(--border-default)',
            color: showGrid ? '#FFFFFF' : 'var(--text-primary)',
          }}
        >
          <Grid className="h-3.5 w-3.5" />
          Показать модульную сетку (Grid Overlay)
        </button>
      </div>

      {/* Block 1: 3 Ad Banner Formats */}
      <section className="space-y-5">
        <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
          Блок 1. Рекламные баннеры в 3 форматах
        </h3>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Banner 1200x628 */}
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                Таргет / Рекламная сеть / B2B-площадки
              </span>
              <span className="font-mono-kpi" style={{ color: 'var(--text-muted)' }}>
                1200 × 628
              </span>
            </div>

            <div
              className="relative min-h-48 sm:aspect-[1200/628] sm:min-h-72 w-full overflow-hidden border p-5 sm:p-7"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <GridOverlay visible={showGrid} />
              <div className="relative z-10 flex h-full items-center justify-between gap-4">
                <div className="max-w-sm space-y-2.5">
                  <span
                    className="sf-badge inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
                  >
                    <Sparkles className="h-3 w-3" />
                    SkillFlow B2B
                  </span>
                  <h4 className="text-base font-bold leading-tight sm:text-2xl" style={{ color: 'var(--text-primary)' }}>
                    Соберите маршрут онбординга
                  </h4>
                  <p className="hidden text-xs sm:block" style={{ color: 'var(--text-secondary)' }}>
                    Аналитика отделов, квизы и геймификация в единой платформе.
                  </p>
                  <span
                    className="sf-btn inline-flex items-center gap-1.5 text-[11px] font-semibold text-white sm:text-xs"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    Открыть демо
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div
                  className="hidden w-44 shrink-0 space-y-2 border p-3 sm:block"
                  style={{
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-default)',
                  }}
                >
                  <p className="text-[10px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                    ПРИМЕР ПРОГРЕССА
                  </p>
                  <p className="font-mono-kpi text-2xl font-bold" style={{ color: 'var(--accent-ink)' }}>
                    86%
                  </p>
                  <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                    <div className="h-full w-[86%] rounded-full" style={{ backgroundColor: 'var(--accent-primary)' }} />
                  </div>
                </div>
              </div>
            </div>

            <RationaleCard
              goal="Лидогенерация на лендинг и запись на демо через контекстную и B2B-рекламу."
              audience="HRD, Head of L&D, CEO компаний от 50 сотрудников."
              hierarchy="Левый якорь с оффером о маршруте и контрастной CTA-кнопкой + правый UI-пруф с цифрой 86% задают гипотезу для проверки CTR в холодной ленте."
            />
          </div>

          {/* Banner 1080x1080 */}
          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                Пост в соцсетях / Telegram / ВК
              </span>
              <span className="font-mono-kpi" style={{ color: 'var(--text-muted)' }}>
                1080 × 1080
              </span>
            </div>

            <div
              className="relative mx-auto aspect-square min-h-80 w-full max-w-[360px] overflow-hidden border p-6"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <GridOverlay visible={showGrid} />
              <div className="relative z-10 flex h-full flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold" style={{ color: 'var(--accent-ink)' }}>
                    SkillFlow
                  </span>
                  <span
                    className="font-mono-kpi sf-badge px-2 py-0.5 text-[11px] font-bold"
                    style={{ backgroundColor: 'var(--status-danger-bg)', color: 'var(--status-danger-text)' }}
                  >
                    Условный пример
                  </span>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xl font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                    Сколько стоит уход новичка на 2-й неделе?
                  </h4>
                  <p className="font-mono-kpi text-3xl font-bold" style={{ color: 'var(--accent-ink)' }}>
                    420 000 ₽
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Измените условия расчёта в демоверсии.
                  </p>
                </div>

                <div className="flex items-center justify-between border-t pt-3 text-xs font-semibold" style={{ borderColor: 'var(--border-default)', color: 'var(--accent-ink)' }}>
                  <span>Открыть калькулятор</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>

            <RationaleCard
              goal="Остановить скролл в ленте Telegram/ВК за счёт провокационной финансовой метрики."
              audience="Собственники бизнеса, CFO и руководители отделов продаж."
              hierarchy="Пример суммы 420 000 ₽ в центре квадрата служит главным визуальным магнитом, переводя внимание на CTA внизу."
            />
          </div>
        </div>

        {/* Banner 1080x1920 Stories */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                Stories / вертикальный формат
              </span>
              <span className="font-mono-kpi" style={{ color: 'var(--text-muted)' }}>
                1080 × 1920
              </span>
            </div>

            <div
              className="relative mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden border p-5"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <GridOverlay visible={showGrid} />
              <div className="relative z-10 flex h-full flex-col justify-between gap-3">
                <span
                  className="sf-badge inline-flex self-start px-2.5 py-1 text-[11px] font-semibold"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
                >
                  Демо SkillFlow
                </span>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Flame className="h-5 w-5 text-amber-500" />
                    <span className="font-mono-kpi text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                      Стрик 9 дней
                    </span>
                  </div>
                  <h4 className="text-lg font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                    Учебный план всегда под рукой
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    Микро-уроки с телефона и мгновенный контроль прогресса для руководителя.
                  </p>
                </div>

                <div
                  className="sf-btn flex items-center justify-center gap-1.5 text-xs font-semibold text-white"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  <span>Смотреть демо</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 lg:pt-8">
            <RationaleCard
              goal="Вовлечь мобильную аудиторию через вертикальный полноэкранный формат и перевести в живое демо."
              audience="HR-менеджеры, рекрутеры и тимлиды, просматривающие ленту со смартфона."
              hierarchy="Соблюдены безопасные отступы сверху и снизу под интерфейс Stories; ключевой оффер и кнопка CTA размещены в нижней трети под большой палец."
            />
          </div>
        </div>
      </section>

      {/* Block 2: Carousel 1080x1350 */}
      <section className="space-y-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              Блок 2. Карусель для соцсетей (4 слайда · 1080×1350)
            </h3>
            <span className="font-mono-kpi text-xs" style={{ color: 'var(--text-muted)' }}>
              Соотношение 4:5 (1080 × 1350)
            </span>
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
            Тема: «4 возможные сложности первых недель и способы помочь новичку»
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {CAROUSEL_SLIDES.map((slide, idx) => (
            <div
              key={slide.step}
              className="relative aspect-[1080/1350] min-h-96 overflow-hidden border p-5"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: idx === 3 ? 'var(--accent-soft)' : 'var(--bg-surface)',
                borderColor: idx === 3 ? 'var(--accent-primary)' : 'var(--border-default)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <GridOverlay visible={showGrid} />
              <div className="relative z-10 flex h-full flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <span
                    className="sf-badge px-2 py-0.5 text-[10px] font-semibold"
                    style={{
                      backgroundColor: idx === 3 ? 'var(--accent-primary)' : 'var(--bg-subtle)',
                      color: idx === 3 ? '#FFFFFF' : 'var(--text-secondary)',
                    }}
                  >
                    {slide.tag}
                  </span>
                  <span className="font-mono-kpi text-[11px] font-bold" style={{ color: 'var(--text-muted)' }}>
                    {slide.step}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {idx < 3 ? (
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--accent-ink)' }} />
                  )}
                  <h4 className="text-base font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                    {slide.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {slide.body}
                  </p>
                </div>

                <div
                  className="border-t pt-3 text-[11px] font-semibold"
                  style={{
                    borderColor: 'var(--border-default)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  {slide.fix}
                </div>
              </div>
            </div>
          ))}
        </div>

        <RationaleCard
          goal="Увеличить дочитываемость (swipe-through rate) и сохранения поста за счёт последовательного разбора боли и решения."
          audience="HR-директора, тимлиды и основатели растущих B2B-команд."
          hierarchy="Единый ритм шапки (тег + номер 01/04), крупный заголовок проблемы в центре и акцентный вывод внизу; 4-й слайд выделен мягким акцентным фоном для конверсии."
        />
      </section>
    </div>
  );
};
