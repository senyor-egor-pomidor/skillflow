export type EmployeeStatus = 'В процессе' | 'Завершён' | 'Просрочен';

export type DepartmentName =
  | 'Разработка'
  | 'Продукт и дизайн'
  | 'Продажи B2B'
  | 'Клиентский успех'
  | 'Маркетинг'
  | 'HR и Операции';

export interface CourseHistoryItem {
  comment?: string;
  courseId: string;
  courseTitle: string;
  status: EmployeeStatus;
  progress: number;
  score?: number;
  completedAt?: string;
  dueDate: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: DepartmentName;
  email: string;
  avatarColor: string;
  initials: string;
  status: EmployeeStatus;
  progress: number;
  startDate: string;
  adaptationDays: number;
  mentor: string;
  xp: number;
  streakDays: number;
  overdueCourses: number;
  courseHistory: CourseHistoryItem[];
}

export interface Department {
  id: string;
  name: DepartmentName;
  head: string;
  employeesCount: number;
  avgProgress: number;
  completionRate: number;
  avgAdaptationDays: number;
}

export interface LessonItem {
  id: string;
  title: string;
  durationMinutes: number;
  type: 'theory' | 'video' | 'quiz';
  completed: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: LessonItem[];
}

export interface Course {
  comment?: string;
  id: string;
  title: string;
  category: string;
  department: DepartmentName | 'Все отделы';
  durationHours: number;
  lessonsCount: number;
  xpReward: number;
  mandatory: boolean;
  description: string;
  progress: number;
  status: EmployeeStatus;
  dueDate: string;
  modules: CourseModule[];
}

export interface MonthlyDepartmentStat {
  month: string;
  'Разработка': number;
  'Продукт и дизайн': number;
  'Продажи B2B': number;
  'Клиентский успех': number;
  'Маркетинг': number;
  'HR и Операции': number;
  avgCompletion: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  earnedDate?: string;
  iconName: 'flame' | 'award' | 'zap' | 'shield' | 'target';
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'dept-dev',
    name: 'Разработка',
    head: 'Дмитрий Соколов',
    employeesCount: 42,
    avgProgress: 86,
    completionRate: 81,
    avgAdaptationDays: 19,
  },
  {
    id: 'dept-product',
    name: 'Продукт и дизайн',
    head: 'Елена Морозова',
    employeesCount: 18,
    avgProgress: 91,
    completionRate: 89,
    avgAdaptationDays: 16,
  },
  {
    id: 'dept-sales',
    name: 'Продажи B2B',
    head: 'Артём Волков',
    employeesCount: 28,
    avgProgress: 68,
    completionRate: 62,
    avgAdaptationDays: 24,
  },
  {
    id: 'dept-cs',
    name: 'Клиентский успех',
    head: 'Ольга Кузнецова',
    employeesCount: 22,
    avgProgress: 79,
    completionRate: 74,
    avgAdaptationDays: 21,
  },
  {
    id: 'dept-mkt',
    name: 'Маркетинг',
    head: 'Ирина Белова',
    employeesCount: 14,
    avgProgress: 84,
    completionRate: 78,
    avgAdaptationDays: 18,
  },
  {
    id: 'dept-hr',
    name: 'HR и Операции',
    head: 'Наталья Орлова',
    employeesCount: 12,
    avgProgress: 94,
    completionRate: 92,
    avgAdaptationDays: 14,
  },
];

export const COURSES: Course[] = [
  {
    id: 'crs-1',
    title: 'Архитектура продукта и стек SkillFlow',
    category: 'Технический онбординг',
    department: 'Разработка',
    durationHours: 4.5,
    lessonsCount: 12,
    xpReward: 350,
    mandatory: true,
    description:
      'Погружение в микросервисную архитектуру, стандарты TypeScript, CI/CD-пайплайны и правила код-ревью.',
    progress: 75,
    status: 'В процессе',
    dueDate: '12.12.2026',
    modules: [
      {
        id: 'mod-1',
        title: 'Модуль 1. Введение в платформу',
        lessons: [
          { id: 'l-1', title: 'Обзор сервисов и репозиториев', durationMinutes: 15, type: 'theory', completed: true },
          { id: 'l-2', title: 'Локальная среда и Docker Compose', durationMinutes: 20, type: 'video', completed: true },
        ],
      },
      {
        id: 'mod-2',
        title: 'Модуль 2. Стандарты разработки и безопасности',
        lessons: [
          { id: 'l-3', title: 'Политики доступа и работа с секретами', durationMinutes: 18, type: 'theory', completed: true },
          { id: 'l-4', title: 'Контрольный мини-тест по модулю', durationMinutes: 10, type: 'quiz', completed: false },
        ],
      },
    ],
  },
  {
    id: 'crs-2',
    title: 'Информационная безопасность и 152-ФЗ',
    category: 'Комплаенс',
    department: 'Все отделы',
    durationHours: 2.0,
    lessonsCount: 6,
    xpReward: 200,
    mandatory: true,
    description:
      'Базовые правила работы с персональными данными клиентов, защита рабочих станций и фишинг-тесты.',
    progress: 100,
    status: 'Завершён',
    dueDate: '01.12.2026',
    modules: [
      {
        id: 'mod-2-1',
        title: 'Модуль 1. Защита данных',
        lessons: [
          { id: 'l-2-1', title: 'Категории данных и 152-ФЗ', durationMinutes: 25, type: 'theory', completed: true },
          { id: 'l-2-2', title: 'Итоговая проверка знаний', durationMinutes: 15, type: 'quiz', completed: true },
        ],
      },
    ],
  },
  {
    id: 'crs-3',
    title: 'Методология B2B-продаж Enterprise-клиентам',
    category: 'Коммерция',
    department: 'Продажи B2B',
    durationHours: 6.0,
    lessonsCount: 14,
    xpReward: 450,
    mandatory: true,
    description:
      'Квалификация сделок по MEDDIC, проведение демо-презентаций для HRD и работа с возражениями службы безопасности.',
    progress: 40,
    status: 'В процессе',
    dueDate: '18.12.2026',
    modules: [
      {
        id: 'mod-3-1',
        title: 'Модуль 1. Квалификация лидов',
        lessons: [
          { id: 'l-3-1', title: 'Разбор фреймворка MEDDIC', durationMinutes: 22, type: 'video', completed: true },
          { id: 'l-3-2', title: 'Карта стейкхолдеров клиента', durationMinutes: 18, type: 'theory', completed: false },
        ],
      },
    ],
  },
  {
    id: 'crs-4',
    title: 'Дизайн-система FlowUI и доступность',
    category: 'Продукт и дизайн',
    department: 'Продукт и дизайн',
    durationHours: 3.5,
    lessonsCount: 9,
    xpReward: 300,
    mandatory: false,
    description:
      'Токены, сетки, контрастность WCAG AA и правила передачи макетов в разработку.',
    progress: 100,
    status: 'Завершён',
    dueDate: '28.11.2026',
    modules: [
      {
        id: 'mod-4-1',
        title: 'Модуль 1. Токены и компоненты',
        lessons: [
          { id: 'l-4-1', title: 'Семантические токены цвета', durationMinutes: 20, type: 'theory', completed: true },
        ],
      },
    ],
  },
  {
    id: 'crs-5',
    title: 'Управление инцидентами и SLA поддержки',
    category: 'Клиентский сервис',
    department: 'Клиентский успех',
    durationHours: 3.0,
    lessonsCount: 8,
    xpReward: 250,
    mandatory: true,
    description:
      'Регламент эскалаций L1–L3, коммуникация с корпоративными заказчиками при сбоях и ведение постмортемов.',
    progress: 25,
    status: 'Просрочен',
    dueDate: '29.11.2026',
    modules: [],
  },
  {
    id: 'crs-6',
    title: 'Performance-маркетинг в B2B SaaS',
    category: 'Маркетинг',
    department: 'Маркетинг',
    durationHours: 4.0,
    lessonsCount: 10,
    xpReward: 320,
    mandatory: false,
    description:
      'Аналитика воронки MQL -> SQL, сквозная атрибуция и запуск ABM-кампаний.',
    progress: 60,
    status: 'В процессе',
    dueDate: '20.12.2026',
    modules: [],
  },
  {
    id: 'crs-7',
    title: 'Культура обратной связи и 1-on-1 встречи',
    category: 'Софт-скиллы',
    department: 'Все отделы',
    durationHours: 1.5,
    lessonsCount: 5,
    xpReward: 150,
    mandatory: true,
    description:
      'Как давать развивающую обратную связь по модели SBI и фиксировать договорённости на испытательном сроке.',
    progress: 100,
    status: 'Завершён',
    dueDate: '25.11.2026',
    modules: [],
  },
  {
    id: 'crs-8',
    title: 'HR-аналитика и метрики удержания',
    category: 'Управление',
    department: 'HR и Операции',
    durationHours: 3.0,
    lessonsCount: 7,
    xpReward: 280,
    mandatory: false,
    description:
      'Расчёт eNPS, Time-to-Productivity, анализ когорт новичков и работа с рисками выгорания.',
    progress: 80,
    status: 'В процессе',
    dueDate: '15.12.2026',
    modules: [],
  },
];

export const MONTHLY_STATS: MonthlyDepartmentStat[] = [
  {
    month: 'Июл',
    'Разработка': 68,
    'Продукт и дизайн': 74,
    'Продажи B2B': 52,
    'Клиентский успех': 61,
    'Маркетинг': 66,
    'HR и Операции': 80,
    avgCompletion: 67,
  },
  {
    month: 'Авг',
    'Разработка': 72,
    'Продукт и дизайн': 79,
    'Продажи B2B': 56,
    'Клиентский успех': 65,
    'Маркетинг': 70,
    'HR и Операции': 84,
    avgCompletion: 71,
  },
  {
    month: 'Сен',
    'Разработка': 77,
    'Продукт и дизайн': 83,
    'Продажи B2B': 59,
    'Клиентский успех': 70,
    'Маркетинг': 75,
    'HR и Операции': 87,
    avgCompletion: 75,
  },
  {
    month: 'Окт',
    'Разработка': 81,
    'Продукт и дизайн': 86,
    'Продажи B2B': 63,
    'Клиентский успех': 73,
    'Маркетинг': 79,
    'HR и Операции': 90,
    avgCompletion: 79,
  },
  {
    month: 'Ноя',
    'Разработка': 84,
    'Продукт и дизайн': 89,
    'Продажи B2B': 65,
    'Клиентский успех': 76,
    'Маркетинг': 82,
    'HR и Операции': 92,
    avgCompletion: 81,
  },
  {
    month: 'Дек',
    'Разработка': 86,
    'Продукт и дизайн': 91,
    'Продажи B2B': 68,
    'Клиентский успех': 79,
    'Маркетинг': 84,
    'HR и Операции': 94,
    avgCompletion: 84,
  },
];

export const EMPLOYEES: Employee[] = [
  {
    id: 'emp-1',
    name: 'Алексей Смирнов',
    role: 'Senior Frontend-разработчик',
    department: 'Разработка',
    email: 'a.smirnov@skillflow.invalid',
    avatarColor: '#4F46E5',
    initials: 'АС',
    status: 'В процессе',
    progress: 78,
    startDate: '14.11.2026',
    adaptationDays: 19,
    mentor: 'Дмитрий Соколов',
    xp: 1240,
    streakDays: 9,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-2', courseTitle: 'Информационная безопасность и 152-ФЗ', status: 'Завершён', progress: 100, score: 96, completedAt: '20.11.2026', dueDate: '01.12.2026' },
      { courseId: 'crs-1', courseTitle: 'Архитектура продукта и стек SkillFlow', status: 'В процессе', progress: 75, dueDate: '12.12.2026' },
      { courseId: 'crs-7', courseTitle: 'Культура обратной связи и 1-on-1 встречи', status: 'Завершён', progress: 100, score: 100, completedAt: '24.11.2026', dueDate: '25.11.2026' },
    ],
  },
  {
    id: 'emp-2',
    name: 'Мария Волкова',
    role: 'Account Executive B2B',
    department: 'Продажи B2B',
    email: 'm.volkova@skillflow.invalid',
    avatarColor: '#BE123C',
    initials: 'МВ',
    status: 'Просрочен',
    progress: 34,
    startDate: '02.11.2026',
    adaptationDays: 31,
    mentor: 'Артём Волков',
    xp: 480,
    streakDays: 2,
    overdueCourses: 2,
    courseHistory: [
      { courseId: 'crs-3', courseTitle: 'Методология B2B-продаж Enterprise-клиентам', status: 'Просрочен', progress: 40, dueDate: '28.11.2026' },
      { courseId: 'crs-2', courseTitle: 'Информационная безопасность и 152-ФЗ', status: 'Просрочен', progress: 28, dueDate: '30.11.2026' },
    ],
  },
  {
    id: 'emp-3',
    name: 'Игорь Петров',
    role: 'Backend-разработчик (Go)',
    department: 'Разработка',
    email: 'i.petrov@skillflow.invalid',
    avatarColor: '#0369A1',
    initials: 'ИП',
    status: 'Завершён',
    progress: 100,
    startDate: '10.10.2026',
    adaptationDays: 18,
    mentor: 'Дмитрий Соколов',
    xp: 2150,
    streakDays: 14,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-1', courseTitle: 'Архитектура продукта и стек SkillFlow', status: 'Завершён', progress: 100, score: 94, completedAt: '25.10.2026', dueDate: '01.11.2026' },
      { courseId: 'crs-2', courseTitle: 'Информационная безопасность и 152-ФЗ', status: 'Завершён', progress: 100, score: 100, completedAt: '18.10.2026', dueDate: '25.10.2026' },
    ],
  },
  {
    id: 'emp-4',
    name: 'Анна Козлова',
    role: 'Продуктовый дизайнер',
    department: 'Продукт и дизайн',
    email: 'a.kozlova@skillflow.invalid',
    avatarColor: '#6D28D9',
    initials: 'АК',
    status: 'Завершён',
    progress: 100,
    startDate: '18.10.2026',
    adaptationDays: 15,
    mentor: 'Елена Морозова',
    xp: 1890,
    streakDays: 12,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-4', courseTitle: 'Дизайн-система FlowUI и доступность', status: 'Завершён', progress: 100, score: 98, completedAt: '02.11.2026', dueDate: '10.11.2026' },
      { courseId: 'crs-7', courseTitle: 'Культура обратной связи и 1-on-1 встречи', status: 'Завершён', progress: 100, score: 92, completedAt: '27.10.2026', dueDate: '05.11.2026' },
    ],
  },
  {
    id: 'emp-5',
    name: 'Кирилл Новиков',
    role: 'Customer Success Manager',
    department: 'Клиентский успех',
    email: 'k.novikov@skillflow.invalid',
    avatarColor: '#B45309',
    initials: 'КН',
    status: 'Просрочен',
    progress: 42,
    startDate: '05.11.2026',
    adaptationDays: 28,
    mentor: 'Ольга Кузнецова',
    xp: 560,
    streakDays: 1,
    overdueCourses: 1,
    courseHistory: [
      { courseId: 'crs-5', courseTitle: 'Управление инцидентами и SLA поддержки', status: 'Просрочен', progress: 25, dueDate: '29.11.2026' },
      { courseId: 'crs-2', courseTitle: 'Информационная безопасность и 152-ФЗ', status: 'Завершён', progress: 100, score: 88, completedAt: '15.11.2026', dueDate: '20.11.2026' },
    ],
  },
  {
    id: 'emp-6',
    name: 'Дарья Фёдорова',
    role: 'Performance-маркетолог',
    department: 'Маркетинг',
    email: 'd.fedorova@skillflow.invalid',
    avatarColor: '#047857',
    initials: 'ДФ',
    status: 'В процессе',
    progress: 67,
    startDate: '12.11.2026',
    adaptationDays: 21,
    mentor: 'Ирина Белова',
    xp: 980,
    streakDays: 6,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-6', courseTitle: 'Performance-маркетинг в B2B SaaS', status: 'В процессе', progress: 60, dueDate: '20.12.2026' },
      { courseId: 'crs-2', courseTitle: 'Информационная безопасность и 152-ФЗ', status: 'Завершён', progress: 100, score: 95, completedAt: '22.11.2026', dueDate: '01.12.2026' },
    ],
  },
  {
    id: 'emp-7',
    name: 'Роман Лебедев',
    role: 'QA-инженер автоматизации',
    department: 'Разработка',
    email: 'r.lebedev@skillflow.invalid',
    avatarColor: '#4338CA',
    initials: 'РЛ',
    status: 'В процессе',
    progress: 82,
    startDate: '09.11.2026',
    adaptationDays: 24,
    mentor: 'Дмитрий Соколов',
    xp: 1410,
    streakDays: 8,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-1', courseTitle: 'Архитектура продукта и стек SkillFlow', status: 'В процессе', progress: 80, dueDate: '12.12.2026' },
      { courseId: 'crs-2', courseTitle: 'Информационная безопасность и 152-ФЗ', status: 'Завершён', progress: 100, score: 90, completedAt: '19.11.2026', dueDate: '01.12.2026' },
    ],
  },
  {
    id: 'emp-8',
    name: 'Екатерина Павлова',
    role: 'HR Business Partner',
    department: 'HR и Операции',
    email: 'e.pavlova@skillflow.invalid',
    avatarColor: '#BE185D',
    initials: 'ЕП',
    status: 'Завершён',
    progress: 100,
    startDate: '04.10.2026',
    adaptationDays: 13,
    mentor: 'Наталья Орлова',
    xp: 2300,
    streakDays: 19,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-8', courseTitle: 'HR-аналитика и метрики удержания', status: 'Завершён', progress: 100, score: 100, completedAt: '16.10.2026', dueDate: '25.10.2026' },
      { courseId: 'crs-7', courseTitle: 'Культура обратной связи и 1-on-1 встречи', status: 'Завершён', progress: 100, score: 97, completedAt: '12.10.2026', dueDate: '20.10.2026' },
    ],
  },
  {
    id: 'emp-9',
    name: 'Максим Егоров',
    role: 'SDR / Специалист по лидогенерации',
    department: 'Продажи B2B',
    email: 'm.egorov@skillflow.invalid',
    avatarColor: '#C2410C',
    initials: 'МЕ',
    status: 'В процессе',
    progress: 55,
    startDate: '19.11.2026',
    adaptationDays: 14,
    mentor: 'Артём Волков',
    xp: 720,
    streakDays: 5,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-3', courseTitle: 'Методология B2B-продаж Enterprise-клиентам', status: 'В процессе', progress: 55, dueDate: '18.12.2026' },
    ],
  },
  {
    id: 'emp-10',
    name: 'София Захарова',
    role: 'Product Manager',
    department: 'Продукт и дизайн',
    email: 's.zakharova@skillflow.invalid',
    avatarColor: '#0F766E',
    initials: 'СЗ',
    status: 'В процессе',
    progress: 88,
    startDate: '01.11.2026',
    adaptationDays: 17,
    mentor: 'Елена Морозова',
    xp: 1620,
    streakDays: 11,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-4', courseTitle: 'Дизайн-система FlowUI и доступность', status: 'Завершён', progress: 100, score: 95, completedAt: '18.11.2026', dueDate: '28.11.2026' },
      { courseId: 'crs-7', courseTitle: 'Культура обратной связи и 1-on-1 встречи', status: 'В процессе', progress: 76, dueDate: '10.12.2026' },
    ],
  },
  {
    id: 'emp-11',
    name: 'Никита Семёнов',
    role: 'DevOps-инженер',
    department: 'Разработка',
    email: 'n.semenov@skillflow.invalid',
    avatarColor: '#1D4ED8',
    initials: 'НС',
    status: 'Завершён',
    progress: 100,
    startDate: '15.10.2026',
    adaptationDays: 16,
    mentor: 'Дмитрий Соколов',
    xp: 2040,
    streakDays: 15,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-1', courseTitle: 'Архитектура продукта и стек SkillFlow', status: 'Завершён', progress: 100, score: 99, completedAt: '31.10.2026', dueDate: '10.11.2026' },
    ],
  },
  {
    id: 'emp-12',
    name: 'Алина Громова',
    role: 'Специалист техподдержки L2',
    department: 'Клиентский успех',
    email: 'a.gromova@skillflow.invalid',
    avatarColor: '#7E22CE',
    initials: 'АГ',
    status: 'В процессе',
    progress: 72,
    startDate: '11.11.2026',
    adaptationDays: 22,
    mentor: 'Ольга Кузнецова',
    xp: 1080,
    streakDays: 7,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-5', courseTitle: 'Управление инцидентами и SLA поддержки', status: 'В процессе', progress: 72, dueDate: '14.12.2026' },
    ],
  },
  {
    id: 'emp-13',
    name: 'Владислав Тихонов',
    role: 'Enterprise Account Manager',
    department: 'Продажи B2B',
    email: 'v.tikhonov@skillflow.invalid',
    avatarColor: '#B91C1C',
    initials: 'ВТ',
    status: 'Просрочен',
    progress: 29,
    startDate: '01.11.2026',
    adaptationDays: 32,
    mentor: 'Артём Волков',
    xp: 390,
    streakDays: 0,
    overdueCourses: 2,
    courseHistory: [
      { courseId: 'crs-3', courseTitle: 'Методология B2B-продаж Enterprise-клиентам', status: 'Просрочен', progress: 30, dueDate: '27.11.2026' },
      { courseId: 'crs-7', courseTitle: 'Культура обратной связи и 1-on-1 встречи', status: 'Просрочен', progress: 28, dueDate: '25.11.2026' },
    ],
  },
  {
    id: 'emp-14',
    name: 'Юлия Крылова',
    role: 'Контент-маркетолог B2B',
    department: 'Маркетинг',
    email: 'y.krylova@skillflow.invalid',
    avatarColor: '#0E7490',
    initials: 'ЮК',
    status: 'Завершён',
    progress: 100,
    startDate: '09.10.2026',
    adaptationDays: 17,
    mentor: 'Ирина Белова',
    xp: 1950,
    streakDays: 10,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-6', courseTitle: 'Performance-маркетинг в B2B SaaS', status: 'Завершён', progress: 100, score: 94, completedAt: '26.10.2026', dueDate: '05.11.2026' },
    ],
  },
  {
    id: 'emp-15',
    name: 'Павел Жуков',
    role: 'Системный аналитик',
    department: 'Разработка',
    email: 'p.zhukov@skillflow.invalid',
    avatarColor: '#4F46E5',
    initials: 'ПЖ',
    status: 'В процессе',
    progress: 64,
    startDate: '17.11.2026',
    adaptationDays: 16,
    mentor: 'Дмитрий Соколов',
    xp: 890,
    streakDays: 4,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-1', courseTitle: 'Архитектура продукта и стек SkillFlow', status: 'В процессе', progress: 64, dueDate: '16.12.2026' },
    ],
  },
  {
    id: 'emp-16',
    name: 'Вероника Беляева',
    role: 'UX-исследователь',
    department: 'Продукт и дизайн',
    email: 'v.belyaeva@skillflow.invalid',
    avatarColor: '#A21CAF',
    initials: 'ВБ',
    status: 'Завершён',
    progress: 100,
    startDate: '12.10.2026',
    adaptationDays: 14,
    mentor: 'Елена Морозова',
    xp: 2110,
    streakDays: 13,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-4', courseTitle: 'Дизайн-система FlowUI и доступность', status: 'Завершён', progress: 100, score: 97, completedAt: '26.10.2026', dueDate: '01.11.2026' },
    ],
  },
  {
    id: 'emp-17',
    name: 'Тимур Алиев',
    role: 'Менеджер по внедрению',
    department: 'Клиентский успех',
    email: 't.aliev@skillflow.invalid',
    avatarColor: '#047857',
    initials: 'ТА',
    status: 'В процессе',
    progress: 91,
    startDate: '03.11.2026',
    adaptationDays: 20,
    mentor: 'Ольга Кузнецова',
    xp: 1740,
    streakDays: 11,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-5', courseTitle: 'Управление инцидентами и SLA поддержки', status: 'В процессе', progress: 91, dueDate: '10.12.2026' },
    ],
  },
  {
    id: 'emp-18',
    name: 'Оксана Мельникова',
    role: 'Специалист по кадровому учёту',
    department: 'HR и Операции',
    email: 'o.melnikova@skillflow.invalid',
    avatarColor: '#6D28D9',
    initials: 'ОМ',
    status: 'В процессе',
    progress: 85,
    startDate: '08.11.2026',
    adaptationDays: 15,
    mentor: 'Наталья Орлова',
    xp: 1530,
    streakDays: 9,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-8', courseTitle: 'HR-аналитика и метрики удержания', status: 'В процессе', progress: 85, dueDate: '15.12.2026' },
    ],
  },
  {
    id: 'emp-19',
    name: 'Денис Крымов',
    role: 'Frontend-разработчик (React)',
    department: 'Разработка',
    email: 'd.krymov@skillflow.invalid',
    avatarColor: '#0369A1',
    initials: 'ДК',
    status: 'Просрочен',
    progress: 48,
    startDate: '04.11.2026',
    adaptationDays: 29,
    mentor: 'Дмитрий Соколов',
    xp: 640,
    streakDays: 1,
    overdueCourses: 1,
    courseHistory: [
      { courseId: 'crs-1', courseTitle: 'Архитектура продукта и стек SkillFlow', status: 'Просрочен', progress: 48, dueDate: '30.11.2026' },
    ],
  },
  {
    id: 'emp-20',
    name: 'Полина Васильева',
    role: 'Event- и комьюнити-менеджер',
    department: 'Маркетинг',
    email: 'p.vasilieva@skillflow.invalid',
    avatarColor: '#B45309',
    initials: 'ПВ',
    status: 'В процессе',
    progress: 76,
    startDate: '14.11.2026',
    adaptationDays: 19,
    mentor: 'Ирина Белова',
    xp: 1190,
    streakDays: 7,
    overdueCourses: 0,
    courseHistory: [
      { courseId: 'crs-6', courseTitle: 'Performance-маркетинг в B2B SaaS', status: 'В процессе', progress: 76, dueDate: '20.12.2026' },
    ],
  },
];

export const LESSON_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    question: 'Где должны храниться секреты и токены доступа к внешним API согласно политике SkillFlow?',
    options: [
      'В файле .env.production внутри Git-репозитория',
      'В корпоративном Vault-хранилище с выдачей через CI/CD-переменные',
      'В общем чате команды разработки в зашифрованном архиве',
    ],
    correctIndex: 1,
    explanation:
      'Все секреты хранятся централизованно в HashiCorp Vault и инжектятся в окружение только на этапе деплоя.',
  },
  {
    id: 'q-2',
    question: 'Какое минимальное количество аппрувов требуется для мёрджа PR в ветку main?',
    options: [
      'Достаточно автопроверки линтера и тестов',
      'Минимум 1 аппрув от любого сотрудника компании',
      'Минимум 2 аппрува, включая код-овнера затронутого модуля',
    ],
    correctIndex: 2,
    explanation:
      'Критичные сервисы защищены правилом CODEOWNERS: требуется 2 ревью, одно из которых — от владельца модуля.',
  },
  {
    id: 'q-3',
    question: 'Как следует поступать при обнаружении уязвимости в сторонней npm-зависимости?',
    options: [
      'Зафиксировать тикет с приоритетом P1/Security и обновить пакет через PR с проверкой',
      'Отключить аудит зависимостей в CI, чтобы не блокировать релиз',
      'Оставить как есть до следующего квартального рефакторинга',
    ],
    correctIndex: 0,
    explanation:
      'Уязвимости уровня High/Critical требуют немедленного заведения Security-тикета и патч-обновления.',
  },
];

export const EMPLOYEE_BADGES: BadgeItem[] = [
  {
    id: 'b-1',
    title: 'Быстрый старт',
    description: 'Пройден первый курс в первые 3 дня',
    earned: true,
    earnedDate: '17.11.2026',
    iconName: 'zap',
  },
  {
    id: 'b-2',
    title: 'Серия 7 дней',
    description: 'Обучение 7 дней подряд без пропусков',
    earned: true,
    earnedDate: '24.11.2026',
    iconName: 'flame',
  },
  {
    id: 'b-3',
    title: 'Хранитель данных',
    description: 'Курс по 152-ФЗ сдан на 95%+',
    earned: true,
    earnedDate: '20.11.2026',
    iconName: 'shield',
  },
  {
    id: 'b-4',
    title: 'Мастер онбординга',
    description: 'Завершить 100% обязательного плана',
    earned: false,
    iconName: 'award',
  },
];
