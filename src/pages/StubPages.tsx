import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Palette, Presentation, Rocket } from 'lucide-react';

interface StubProps {
  badge: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const StubLayout: React.FC<StubProps> = ({ badge, title, description, icon }) => (
  <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
    <div
      className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md"
      style={{ backgroundColor: 'var(--accent-primary)' }}
    >
      {icon}
    </div>
    <span
      className="rounded-full px-3 py-1 text-xs font-semibold"
      style={{
        backgroundColor: 'var(--accent-soft)',
        color: 'var(--accent-primary)',
      }}
    >
      {badge}
    </span>
    <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
      {title}
    </h1>
    <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
      {description}
    </p>
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <Link
        to="/app"
        className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        style={{ backgroundColor: 'var(--accent-primary)' }}
      >
        Перейти в продукт (/app)
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </div>
);

export const LandingStubPage: React.FC = () => (
  <StubLayout
    badge="Экосистема SkillFlow"
    title="Платформа управляемого онбординга и развития команд"
    description="Заглушка лендинга (/). Основной интерактивный продукт для руководителей и сотрудников доступен в модуле /app."
    icon={<Rocket className="h-7 w-7" />}
  />
);

export const SystemStubPage: React.FC = () => (
  <StubLayout
    badge="Design Tokens & UI Kit"
    title="Дизайн-система SkillFlow"
    description="Заглушка документации токенов (/system). Цветовые переменные Light/Dark, типографика Inter и JetBrains Mono уже подключены в приложении."
    icon={<Palette className="h-7 w-7" />}
  />
);

export const PitchStubPage: React.FC = () => (
  <StubLayout
    badge="Investor & HRD Deck"
    title="Продуктовый питч SkillFlow"
    description="Заглушка презентационного раздела (/pitch). Для демонстрации сценариев руководителя и сотрудника откройте основной модуль /app."
    icon={<Presentation className="h-7 w-7" />}
  />
);
