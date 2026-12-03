import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  Flame,
  FlaskConical,
  Layers,
  Palette,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

type AbVariant = 'A' | 'B';
type BillingCycle = 'month' | 'year';

export const LandingPage: React.FC = () => {
  const { showToast } = useAppState();

  const [abVariant, setAbVariant] = useState<AbVariant>('A');
  const [hypothesisOpen, setHypothesisOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<'analytics' | 'employee' | 'quiz'>('analytics');

  // ROI Calculator state
  const [hiresPerYear, setHiresPerYear] = useState(60);
  const [avgSalary, setAvgSalary] = useState(140000);
  const [adaptationWeeks, setAdaptationWeeks] = useState(12);

  // Pricing state
  const [billing, setBilling] = useState<BillingCycle>('year');

  // Demo Request Form state
  const [demoName, setDemoName] = useState('');
  const [demoEmail, setDemoEmail] = useState('');
  const [demoCompany, setDemoCompany] = useState('');
  const [demoErrors, setDemoErrors] = useState<{ name?: string; email?: string; company?: string }>({});

  // Real-time ROI calculations
  // Assumption: SkillFlow cuts adaptation time by 35% and saves ~14 manager hours per hire
  const savedHoursPerYear = Math.round(hiresPerYear * (adaptationWeeks * 1.15));
  const hourlyCost = Math.round(avgSalary / 168);
  const managerSavings = savedHoursPerYear * hourlyCost * 1.6;
  const retentionSavings = Math.round(hiresPerYear * 0.12 * (avgSalary * 1.8));
  const totalRublesSaved = Math.round(managerSavings + retentionSavings);

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { name?: string; email?: string; company?: string } = {};
    if (!demoName.trim()) errs.name = 'Укажите ваше имя';
    if (!demoEmail.trim() || !demoEmail.includes('@')) errs.email = 'Введите корректный рабочий email';
    if (!demoCompany.trim()) errs.company = 'Укажите название компании';
    setDemoErrors(errs);
    if (Object.keys(errs).length > 0) return;

    showToast(
      'Заявка на демо отправлена',
      `${demoName}, мы направили приглашение и расчёт ROI для ${demoCompany} на ${demoEmail}.`
    );
    setDemoName('');
    setDemoEmail('');
    setDemoCompany('');
  };

  const pricingPlans = [
    {
      name: 'Старт',
      desc: 'Для растущих команд до 50 сотрудников',
      monthPrice: 24900,
      popular: false,
      features: [
        'До 50 активных сотрудников',
        'Готовые шаблоны онбординга',
        'Базовая аналитика по отделам',
        'Мини-квизы и база знаний',
      ],
    },
    {
      name: 'Бизнес',
      desc: 'Оптимально для B2B-компаний 50–300 человек',
      monthPrice: 54900,
      popular: true,
      features: [
        'До 300 активных сотрудников',
        'Геймификация: стрики, XP и бейджи',
        'Интеграция с HRIS и Telegram/Slack',
        'Конструктор курсов и SLA-алерты',
      ],
    },
    {
      name: 'Enterprise',
      desc: 'Индивидуальный контур для корпораций',
      monthPrice: 119000,
      popular: false,
      features: [
        'Неограниченное число сотрудников',
        'SSO (SAML 2.0) и 152-ФЗ контур',
        'Выделенный Customer Success менеджер',
        'Кастомные отчёты и API-доступ',
      ],
    },
  ];

  const formatPrice = (monthPrice: number) => {
    const finalPrice = billing === 'year' ? Math.round(monthPrice * 0.8) : monthPrice;
    return finalPrice.toLocaleString('ru-RU');
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-8 sm:px-6 lg:py-12">
      {/* A/B Test Bar */}
      <section
        className="sf-card border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="sf-badge inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent-primary)',
              }}
            >
              <FlaskConical className="h-3.5 w-3.5" />
              A/B Тест лендинга
            </span>
            <div
              className="inline-flex rounded-lg p-1"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-subtle)',
              }}
            >
              <button
                type="button"
                onClick={() => setAbVariant('A')}
                className="sf-btn px-3 py-1 text-xs font-semibold transition-all"
                style={{
                  backgroundColor: abVariant === 'A' ? 'var(--bg-surface)' : 'transparent',
                  color: abVariant === 'A' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                Вариант A (Продуктовый)
              </button>
              <button
                type="button"
                onClick={() => setAbVariant('B')}
                className="sf-btn px-3 py-1 text-xs font-semibold transition-all"
                style={{
                  backgroundColor: abVariant === 'B' ? 'var(--bg-surface)' : 'transparent',
                  color: abVariant === 'B' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                Вариант B (Финансовый ROI)
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setHypothesisOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 self-start text-xs font-semibold md:self-auto"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>UX-гипотеза эксперимента</span>
            {hypothesisOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {hypothesisOpen && (
          <div
            className="mt-4 grid grid-cols-1 gap-4 border-t pt-4 text-xs sm:grid-cols-3"
            style={{ borderColor: 'var(--border-default)', color: 'var(--text-secondary)' }}
          >
            <div>
              <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                Что тестируем
              </p>
              <p className="mt-1">
                Продуктовый оффер со скоростью адаптации и живым превью UI (A) против финансового оффера с экономией бюджета и снижением текучести (B).
              </p>
            </div>
            <div>
              <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                Целевая аудитория
              </p>
              <p className="mt-1">
                HRD, Head of L&D и руководители отделов B2B-компаний от 50 до 500 сотрудников с регулярным наймом.
              </p>
            </div>
            <div>
              <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                Целевая метрика
              </p>
              <p className="mt-1">
                CTR в «Открыть живое демо» (+18% для A) и CR в заявку «Запросить демо» (+22% для B среди CFO/COO).
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Hero Section (Variant A vs Variant B) */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <span
            className="sf-badge inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-primary)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {abVariant === 'A'
              ? 'B2B EdTech-платформа для онбординга команд'
              : 'Доказанный ROI уже на первом квартале внедрения'}
          </span>

          <h1
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {abVariant === 'A'
              ? 'Выводите новичков на плановую эффективность в 2 раза быстрее'
              : 'Сократите расходы на адаптацию и текучесть на испытательном сроке до 38%'}
          </h1>

          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {abVariant === 'A'
              ? 'Единая платформа для структурного онбординга, интерактивных микро-курсов и аналитики прогресса по каждому отделу. Без хаоса в Notion и таблицах.'
              : 'SkillFlow заменяет десятки часов ручного наставничества автоматическими треками, контрольными квизами и ранним выявлением рисков увольнения.'}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/app"
              className="sf-btn inline-flex items-center gap-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              Открыть живое демо (/app)
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/system"
              className="sf-btn inline-flex items-center gap-2 border text-sm font-semibold transition-colors hover:opacity-80"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            >
              <Palette className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
              Дизайн-система (/system)
            </Link>
          </div>
        </div>

        {/* Right Hero Block: Interactive Mini-Preview (A) or Financial Case Numbers (B) */}
        <div className="lg:col-span-6">
          {abVariant === 'A' ? (
            <div
              className="sf-card border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Интерактивное мини-превью SkillFlow
                </span>
                <div className="inline-flex rounded-lg p-0.5" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  {[
                    { id: 'analytics' as const, label: 'Дашборд' },
                    { id: 'employee' as const, label: 'Стрик & XP' },
                    { id: 'quiz' as const, label: 'Квиз' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPreviewTab(tab.id)}
                      className="rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all"
                      style={{
                        backgroundColor: previewTab === tab.id ? 'var(--bg-surface)' : 'transparent',
                        color: previewTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {previewTab === 'analytics' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="border p-3" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-default)' }}>
                      <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>Ср. прогресс</p>
                      <p className="font-mono-kpi mt-1 text-xl font-bold" style={{ color: 'var(--text-primary)' }}>84%</p>
                    </div>
                    <div className="border p-3" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-default)' }}>
                      <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>Срок адаптации</p>
                      <p className="font-mono-kpi mt-1 text-xl font-bold" style={{ color: 'var(--accent-primary)' }}>19 дн.</p>
                    </div>
                  </div>
                  <div className="space-y-2 border p-3" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-default)' }}>
                    {[
                      { dept: 'Разработка', pct: 86 },
                      { dept: 'Продукт и дизайн', pct: 91 },
                      { dept: 'Продажи B2B', pct: 68 },
                    ].map((row) => (
                      <div key={row.dept} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span style={{ color: 'var(--text-primary)' }}>{row.dept}</span>
                          <span className="font-mono-kpi font-semibold" style={{ color: 'var(--text-primary)' }}>{row.pct}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                          <div className="h-full rounded-full" style={{ width: `${row.pct}%`, backgroundColor: 'var(--accent-primary)' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {previewTab === 'employee' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between border p-3.5" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-default)' }}>
                    <div className="flex items-center gap-2.5">
                      <Flame className="h-5 w-5 text-amber-500" />
                      <div>
                        <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Учебный стрик: 9 дней</p>
                        <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>Уровень 4 · 1 360 XP</p>
                      </div>
                    </div>
                    <span className="sf-badge px-2 py-0.5 text-[11px] font-semibold" style={{ backgroundColor: 'var(--status-success-bg)', color: 'var(--status-success-text)' }}>
                      +120 XP
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Лёгкая геймификация удерживает вовлечённость новичков на уровне 89% до конца испытательного срока.
                  </p>
                </div>
              )}

              {previewTab === 'quiz' && (
                <div className="space-y-2.5 border p-3.5" style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-default)' }}>
                  <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Контрольный мини-квиз по безопасности 152-ФЗ
                  </p>
                  <div className="rounded-lg border px-3 py-2 text-xs font-medium" style={{ borderColor: 'var(--status-success-border)', backgroundColor: 'var(--status-success-bg)', color: 'var(--status-success-text)' }}>
                    ✓ Хранение секретов исключительно в Vault-хранилище
                  </div>
                  <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                    Мгновенная проверка ответов и автоматическая фиксация результата в карточке сотрудника.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div
              className="sf-card border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
                Бенчмарки клиентов SkillFlow (B2B SaaS & FinTech)
              </span>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { metric: '-38%', label: 'Текучесть на испытательном сроке' },
                  { metric: '2.4x', label: 'Быстрее выход менеджеров на план' },
                  { metric: '14.5 млн ₽', label: 'Средняя экономия HR-бюджета в год' },
                  { metric: '18 ч/мес', label: 'Экономия времени каждого тимлида' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border p-4"
                    style={{
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-default)',
                    }}
                  >
                    <p className="font-mono-kpi text-2xl font-bold" style={{ color: 'var(--accent-primary)' }}>
                      {item.metric}
                    </p>
                    <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bento Grid Capabilities */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Всё для управляемого роста команды
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Модульная архитектура для HR-директоров, тимлидов и новых сотрудников.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {[
            {
              span: 'md:col-span-3',
              icon: BarChart3,
              title: 'Аналитика адаптации в реальном времени',
              text: 'Отслеживайте прогресс по отделам, среднее время выхода на продуктивность и просроченные курсы.',
            },
            {
              span: 'md:col-span-3',
              icon: Users,
              title: 'Карточка сотрудника и история курсов',
              text: 'Мгновенный доступ к оценкам за тесты, ментору, стрикам и назначенным программам в одном окне.',
            },
            {
              span: 'md:col-span-2',
              icon: BookOpen,
              title: 'Интерактивные уроки и квизы',
              text: 'Пошаговые модули с теорией и проверкой знаний без переключения между сервисами.',
            },
            {
              span: 'md:col-span-2',
              icon: Zap,
              title: 'Геймификация без перегруза',
              text: 'Стрики, шкала XP и бейджи мотивируют завершать обучение в срок.',
            },
            {
              span: 'md:col-span-2',
              icon: ShieldCheck,
              title: 'Комплаенс и 152-ФЗ',
              text: 'Автоматический контроль обязательных курсов и дедлайнов с уведомлениями.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`sf-card group border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${card.span}`}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-default)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <span
                  className="mb-3 flex h-10 w-10 items-center justify-center transition-transform duration-200 group-hover:scale-110"
                  style={{
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {card.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive ROI Calculator */}
      <section
        className="sf-card border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="mb-6 flex items-center gap-2.5">
          <span
            className="flex h-9 w-9 items-center justify-center text-white"
            style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--accent-primary)' }}
          >
            <Calculator className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Калькулятор ROI онбординга
            </h2>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Оцените годовую экономию времени руководителей и бюджета компании
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            {/* Slider 1 */}
            <div>
              <div className="mb-2 flex justify-between text-xs font-semibold">
                <span style={{ color: 'var(--text-primary)' }}>Количество наймов в год</span>
                <span className="font-mono-kpi" style={{ color: 'var(--accent-primary)' }}>
                  {hiresPerYear} чел.
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={500}
                step={5}
                value={hiresPerYear}
                onChange={(e) => setHiresPerYear(Number(e.target.value))}
                aria-label="Количество наймов в год"
                className="w-full accent-[var(--accent-primary)]"
              />
            </div>

            {/* Slider 2 */}
            <div>
              <div className="mb-2 flex justify-between text-xs font-semibold">
                <span style={{ color: 'var(--text-primary)' }}>Средняя зарплата сотрудника</span>
                <span className="font-mono-kpi" style={{ color: 'var(--accent-primary)' }}>
                  {avgSalary.toLocaleString('ru-RU')} ₽/мес
                </span>
              </div>
              <input
                type="range"
                min={60000}
                max={350000}
                step={10000}
                value={avgSalary}
                onChange={(e) => setAvgSalary(Number(e.target.value))}
                aria-label="Средняя зарплата"
                className="w-full accent-[var(--accent-primary)]"
              />
            </div>

            {/* Slider 3 */}
            <div>
              <div className="mb-2 flex justify-between text-xs font-semibold">
                <span style={{ color: 'var(--text-primary)' }}>Текущий срок адаптации</span>
                <span className="font-mono-kpi" style={{ color: 'var(--accent-primary)' }}>
                  {adaptationWeeks} нед.
                </span>
              </div>
              <input
                type="range"
                min={4}
                max={24}
                step={1}
                value={adaptationWeeks}
                onChange={(e) => setAdaptationWeeks(Number(e.target.value))}
                aria-label="Текущий срок адаптации в неделях"
                className="w-full accent-[var(--accent-primary)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            <div
              className="flex flex-col justify-between border p-5"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
              }}
            >
              <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                Экономия времени руководителей
              </span>
              <p className="font-mono-kpi mt-3 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                {savedHoursPerYear.toLocaleString('ru-RU')} ч
              </p>
              <span className="mt-2 text-[11px]" style={{ color: 'var(--status-success-text)' }}>
                в год за счёт автоматизации треков
              </span>
            </div>

            <div
              className="flex flex-col justify-between border p-5"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-primary)',
              }}
            >
              <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                Прогноз экономии бюджета
              </span>
              <p className="font-mono-kpi mt-3 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--accent-primary)' }}>
                {(totalRublesSaved / 1000000).toFixed(1)} млн ₽
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
                <TrendingUp className="h-3.5 w-3.5" />
                {totalRublesSaved.toLocaleString('ru-RU')} ₽ / год
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing + Demo Request Form */}
      <section className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Прозрачные тарифы
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Выберите подходящий план или оставьте заявку на персональное демо.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-lg p-1"
            style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)' }}
          >
            <button
              type="button"
              onClick={() => setBilling('month')}
              className="sf-btn px-3 py-1.5 text-xs font-semibold transition-all"
              style={{
                backgroundColor: billing === 'month' ? 'var(--bg-surface)' : 'transparent',
                color: billing === 'month' ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              Месяц
            </button>
            <button
              type="button"
              onClick={() => setBilling('year')}
              className="sf-btn px-3 py-1.5 text-xs font-semibold transition-all"
              style={{
                backgroundColor: billing === 'year' ? 'var(--bg-surface)' : 'transparent',
                color: billing === 'year' ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              Год (-20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className="sf-card flex flex-col justify-between border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: plan.popular ? 'var(--accent-primary)' : 'var(--border-default)',
                boxShadow: plan.popular ? 'var(--shadow-md)' : 'var(--shadow-sm)',
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <span
                      className="sf-badge px-2.5 py-0.5 text-[11px] font-semibold text-white"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    >
                      Популярный
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {plan.desc}
                </p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-mono-kpi text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {formatPrice(plan.monthPrice)} ₽
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    / мес
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <Check className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#demo-form"
                className="sf-btn mt-6 block w-full border text-center text-xs font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: plan.popular ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                  borderColor: plan.popular ? 'var(--accent-primary)' : 'var(--border-default)',
                  color: plan.popular ? '#FFFFFF' : 'var(--text-primary)',
                }}
              >
                Выбрать план «{plan.name}»
              </a>
            </div>
          ))}
        </div>

        {/* Request Demo Form */}
        <div
          id="demo-form"
          className="sf-card border"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              <span
                className="sf-badge inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}
              >
                <Layers className="h-3.5 w-3.5" />
                Персональная консультация
              </span>
              <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                Запросить демо SkillFlow
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Покажем платформу на данных вашей компании, соберём пилотный курс за 1 день и подготовим детальный расчёт ROI.
              </p>
            </div>

            <form onSubmit={handleDemoSubmit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              <div>
                <input
                  type="text"
                  value={demoName}
                  onChange={(e) => setDemoName(e.target.value)}
                  placeholder="Ваше имя"
                  aria-label="Ваше имя"
                  className="sf-input w-full border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: demoErrors.name ? '#EF4444' : 'var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                />
                {demoErrors.name && (
                  <p className="mt-1 text-[11px]" style={{ color: 'var(--status-danger-text)' }}>
                    {demoErrors.name}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="email"
                  value={demoEmail}
                  onChange={(e) => setDemoEmail(e.target.value)}
                  placeholder="Корпоративный email"
                  aria-label="Корпоративный email"
                  className="sf-input w-full border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: demoErrors.email ? '#EF4444' : 'var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                />
                {demoErrors.email && (
                  <p className="mt-1 text-[11px]" style={{ color: 'var(--status-danger-text)' }}>
                    {demoErrors.email}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="text"
                  value={demoCompany}
                  onChange={(e) => setDemoCompany(e.target.value)}
                  placeholder="Компания"
                  aria-label="Компания"
                  className="sf-input w-full border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: demoErrors.company ? '#EF4444' : 'var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                />
                {demoErrors.company && (
                  <p className="mt-1 text-[11px]" style={{ color: 'var(--status-danger-text)' }}>
                    {demoErrors.company}
                  </p>
                )}
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="sf-btn inline-flex items-center gap-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  <Send className="h-3.5 w-3.5" />
                  Запросить демо
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
