import {track} from '../data/analytics';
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
import { useAppState } from '../context/appState';

type AbVariant = 'A' | 'B';
type BillingCycle = 'month' | 'year';

export const LandingPage: React.FC = () => {
  const { showToast } = useAppState();

  const recorded = React.useRef(false);
  React.useEffect(() => {
    if (!recorded.current) { track('landing_opened', {}); recorded.current = true; }
  }, []);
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

  const [planName, setPlanName] = useState('');
  const savedHoursPerYear = hiresPerYear * adaptationWeeks * 1.15;
  const managerSavings = savedHoursPerYear * (avgSalary / 168) * 1.6;
  const retentionSavings = hiresPerYear * 0.12 * avgSalary * 1.8;
  const totalRublesSaved = Math.round(managerSavings + retentionSavings);

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { name?: string; email?: string; company?: string } = {};
    if (!demoName.trim()) errs.name = 'Укажите ваше имя';
    if (!demoEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(demoEmail)) errs.email = 'Введите корректный рабочий email';
    if (!demoCompany.trim()) errs.company = 'Укажите название компании';
    setDemoErrors(errs);
    if (Object.keys(errs).length > 0) {
      track('scenario_error', {reason:'invalid_form'});
      const form = e.currentTarget;
      requestAnimationFrame(() => form.querySelector<HTMLInputElement>('[aria-invalid=true]')?.focus());
      return;
    }
    track('demo_form_completed', {});

    showToast(
      'Демонстрация завершена',
      'Поля заполнены корректно. Данные не отправлялись.'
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
        'Концепт интеграции SSO (SAML 2.0)',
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
    <main className="mx-auto max-w-[1440px] space-y-9 px-4 py-5 sm:space-y-16 sm:py-8 sm:px-6 lg:py-12">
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
                color: 'var(--accent-ink)',
              }}
            >
              <FlaskConical className="h-3.5 w-3.5" />
              Два варианта лендинга · гипотеза A/B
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
                aria-pressed={abVariant === 'A'} onClick={() => setAbVariant('A')}
                className="sf-btn px-3 py-1 text-xs font-semibold transition-all"
                style={{
                  backgroundColor: abVariant === 'A' ? 'var(--bg-surface)' : 'transparent',
                  color: abVariant === 'A' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                A · Продукт
              </button>
              <button
                type="button"
                aria-pressed={abVariant === 'B'} onClick={() => setAbVariant('B')}
                className="sf-btn px-3 py-1 text-xs font-semibold transition-all"
                style={{
                  backgroundColor: abVariant === 'B' ? 'var(--bg-surface)' : 'transparent',
                  color: abVariant === 'B' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                B · Расчёт
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={hypothesisOpen} onClick={() => setHypothesisOpen((v) => !v)}
            className="inline-flex min-h-9 items-center gap-1.5 self-start text-xs font-semibold md:self-auto"
            style={{ color: 'var(--accent-ink)' }}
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
                Вариант A показывает интерфейс, вариант B предлагает оценить затраты. Проверяем, какой подход чаще приводит к знакомству с продуктом.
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
                Гипотеза для будущего эксперимента: сравнить долю переходов в продукт и завершённых форм.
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
              color: 'var(--accent-ink)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {abVariant === 'A'
              ? 'Портфолио · прототип B2B EdTech'
              : 'Модель затрат на адаптацию'}
          </span>

          <h1
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {abVariant === 'A'
              ? 'Помогите новичкам освоиться в команде'
              : 'Оцените бюджет адаптации'}
          </h1>

          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {abVariant === 'A'
              ? 'Назначьте курс от лица руководителя, пройдите урок как сотрудник и посмотрите, как изменится прогресс команды.'
              : 'Измените число наймов, оклад и срок обучения. Посмотрите, как эти условия влияют на стоимость времени наставников и замены сотрудников.'}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/app" onClick={() => track('cta_clicked',{destination:'app',variant:abVariant})}
              className="sf-btn inline-flex items-center gap-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              Открыть демо
              <ArrowRight className="h-4 w-4" />
            </Link>
            {abVariant === 'B' ? (
              <a className="sf-btn inline-flex items-center border text-sm font-semibold" href="#roi">Изменить расчёт</a>
            ) : <Link
              to="/system" onClick={() => track('cta_clicked',{destination:'system',variant:abVariant})}
              className="sf-btn inline-flex items-center gap-2 border text-sm font-semibold transition-colors hover:opacity-80"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            >
              <Palette className="h-4 w-4" style={{ color: 'var(--accent-ink)' }} />
              Дизайн-система
            </Link>}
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
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Пример интерфейса · демоданные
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
                      aria-pressed={previewTab === tab.id} onClick={() => setPreviewTab(tab.id)}
                      className="min-h-9 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all"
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
                      <p className="font-mono-kpi mt-1 text-xl font-bold" style={{ color: 'var(--accent-ink)' }}>19 дн.</p>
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
                    Стрик показывает, сколько дней подряд сотрудник занимается.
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
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-ink)' }}>
                Иллюстративный сценарий · условные показатели
              </span>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { metric: hiresPerYear, label: 'Наймов в год' },
                  { metric: adaptationWeeks, label: 'Недель адаптации' },
                  { metric: avgSalary.toLocaleString('ru-RU') + ' ₽', label: 'Оклад в месяц' },
                  { metric: savedHoursPerYear.toLocaleString('ru-RU') + ' ч', label: 'Время наставников по модели за год' },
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
                    <p className="font-mono-kpi text-2xl font-bold" style={{ color: 'var(--accent-ink)' }}>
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
              title: 'Аналитика адаптации',
              text: 'Отслеживайте прогресс по отделам, средний срок адаптации и просроченные курсы.',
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
              text: 'Стрики, шкала XP и бейджи показывают учебные достижения.',
            },
            {
              span: 'md:col-span-2',
              icon: ShieldCheck,
              title: 'Учебный модуль о персональных данных',
              text: 'История обязательных курсов, сроки и результаты в карточке сотрудника.',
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
                    color: 'var(--accent-ink)',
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
      <section id="roi"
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
              Калькулятор затрат на адаптацию
            </h2>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Условный сценарий за год. Результат показывает возможный эффект до затрат на лицензии и внедрение. Для расчёта ROI нужно вычесть эти затраты и разделить разницу на них.
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Часы наставников = наймы × недели × 1,15 ч. Ставка наставника = оклад / 168 ч × 1,6.
              Допустим, замены удаётся избежать для 12% наймов и каждая стоит 1,8 оклада.
              Итого = часы × ставка + наймы × 0,12 × оклад × 1,8. Все коэффициенты заданы для примера.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            {/* Slider 1 */}
            <div>
              <div className="mb-2 flex justify-between text-xs font-semibold">
                <span style={{ color: 'var(--text-primary)' }}>Количество наймов в год</span>
                <span className="font-mono-kpi" style={{ color: 'var(--accent-ink)' }}>
                  {hiresPerYear} чел.
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={500}
                step={5}
                value={hiresPerYear}
                onChange={(e) => { setHiresPerYear(Number(e.target.value)); track('roi_changed',{parameter:'hires'}); }}
                aria-label="Количество наймов в год"
                className="w-full accent-[var(--accent-primary)]"
              />
            </div>

            {/* Slider 2 */}
            <div>
              <div className="mb-2 flex justify-between text-xs font-semibold">
                <span style={{ color: 'var(--text-primary)' }}>Средняя зарплата сотрудника</span>
                <span className="font-mono-kpi" style={{ color: 'var(--accent-ink)' }}>
                  {avgSalary.toLocaleString('ru-RU')} ₽/мес
                </span>
              </div>
              <input
                type="range"
                min={60000}
                max={350000}
                step={10000}
                value={avgSalary}
                onChange={(e) => { setAvgSalary(Number(e.target.value)); track('roi_changed',{parameter:'salary'}); }}
                aria-label="Средняя зарплата"
                className="w-full accent-[var(--accent-primary)]"
              />
            </div>

            {/* Slider 3 */}
            <div>
              <div className="mb-2 flex justify-between text-xs font-semibold">
                <span style={{ color: 'var(--text-primary)' }}>Текущий срок адаптации</span>
                <span className="font-mono-kpi" style={{ color: 'var(--accent-ink)' }}>
                  {adaptationWeeks} нед.
                </span>
              </div>
              <input
                type="range"
                min={4}
                max={24}
                step={1}
                value={adaptationWeeks}
                onChange={(e) => { setAdaptationWeeks(Number(e.target.value)); track('roi_changed',{parameter:'weeks'}); }}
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
                Время наставников
              </span>
              <p className="font-mono-kpi mt-3 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                {savedHoursPerYear.toLocaleString('ru-RU')} ч
              </p>
              <span className="mt-2 text-[11px]" style={{ color: 'var(--status-success-text)' }}>
                в год по условиям модели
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
                Эффект по модели
              </span>
              <p className="font-mono-kpi mt-3 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--accent-ink)' }}>
                {(totalRublesSaved / 1000000).toLocaleString('ru-RU', {maximumFractionDigits: 1})} млн ₽
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold" style={{ color: 'var(--accent-ink)' }}>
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
              Концепция тарифов
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Цены и состав планов приведены для примера. Интеграции, конструктор, API и сопровождение в прототипе недоступны.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-lg p-1"
            style={{ borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)' }}
          >
            <button
              type="button"
              aria-pressed={billing === 'month'} onClick={() => setBilling('month')}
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
              aria-pressed={billing === 'year'} onClick={() => setBilling('year')}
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
                      До 300 человек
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
                      <Check className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-ink)' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#demo-form" onClick={() => {
                  setPlanName(plan.name);
                  track('cta_clicked',{destination:'form',variant:abVariant});
                }}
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
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
              >
                <Layers className="h-3.5 w-3.5" />
                Демонстрационная форма
              </span>
              <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                Демо {planName ? 'тарифа «' + planName + '»' : 'SkillFlow'}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Используйте вымышленные данные. Форма проверяет поля в браузере. Заявка и письмо не отправляются.
              </p>
            </div>

            <form aria-label="Проверка демоформы" autoComplete="off" onSubmit={handleDemoSubmit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              <div>
                <input
                  type="text"
                  value={demoName}
                  onChange={(e) => setDemoName(e.target.value)}
                  placeholder="Ваше имя"
                  aria-label="Ваше имя" aria-invalid={Boolean(demoErrors.name)} aria-describedby={demoErrors.name ? 'error-name' : undefined}
                  className="sf-input w-full border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: demoErrors.name ? '#EF4444' : 'var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                />
                {demoErrors.name && (
                  <p id="error-name" className="mt-1 text-[11px]" style={{ color: 'var(--status-danger-text)' }}>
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
                  aria-label="Корпоративный email" aria-invalid={Boolean(demoErrors.email)} aria-describedby={demoErrors.email ? 'error-email' : undefined}
                  className="sf-input w-full border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: demoErrors.email ? '#EF4444' : 'var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                />
                {demoErrors.email && (
                  <p id="error-email" className="mt-1 text-[11px]" style={{ color: 'var(--status-danger-text)' }}>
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
                  aria-label="Компания" aria-invalid={Boolean(demoErrors.company)} aria-describedby={demoErrors.company ? 'error-company' : undefined}
                  className="sf-input w-full border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: demoErrors.company ? '#EF4444' : 'var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                />
                {demoErrors.company && (
                  <p id="error-company" className="mt-1 text-[11px]" style={{ color: 'var(--status-danger-text)' }}>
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
                  Проверить демоформу
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};
