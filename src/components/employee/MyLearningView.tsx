import React from 'react';
import { Flame, Trophy, Zap, ShieldCheck, Award, PlayCircle, Clock, CheckCircle2 } from 'lucide-react';
import { type Course, EMPLOYEE_BADGES } from '../../data/mockData';
import { useAppState } from '../../context/AppStateContext';
import { EmployeeCoursesSkeleton, EmptyStateCard, ErrorStateBanner } from '../EdgeStateViews';
import { StatusBadge } from '../common/StatusBadge';

interface MyLearningViewProps {
  courses: Course[];
  xp: number;
  streakDays: number;
  onStartLesson: (courseId: string) => void;
}

const WEEK_DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export const MyLearningView: React.FC<MyLearningViewProps> = ({
  courses,
  xp,
  streakDays,
  onStartLesson,
}) => {
  const { edgeState } = useAppState();

  if (edgeState === 'loading') {
    return <EmployeeCoursesSkeleton />;
  }

  if (edgeState === 'error') {
    return <ErrorStateBanner title="Не удалось загрузить учебный план" />;
  }

  if (edgeState === 'empty') {
    return (
      <EmptyStateCard
        title="У вас пока нет назначенных курсов"
        description="Как только руководитель или HR назначит программу адаптации, она появится здесь."
        ctaLabel="Вернуться к демо-данным"
      />
    );
  }

  const totalProgress = Math.round(
    courses.reduce((acc, c) => acc + c.progress, 0) / Math.max(courses.length, 1)
  );
  const completedCourses = courses.filter((c) => c.status === 'Завершён').length;
  const nextLevelXp = 1500;
  const levelProgress = Math.min(100, Math.round((xp / nextLevelXp) * 100));

  const renderBadgeIcon = (name: string) => {
    switch (name) {
      case 'flame':
        return <Flame className="h-4 w-4 text-amber-500" />;
      case 'zap':
        return <Zap className="h-4 w-4 text-indigo-500" />;
      case 'shield':
        return <ShieldCheck className="h-4 w-4 text-emerald-500" />;
      default:
        return <Award className="h-4 w-4 text-purple-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top 3 Gamification & Plan Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Onboarding Plan Card */}
        <div
          className="rounded-xl border p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              План онбординга
            </span>
            <span className="font-mono-kpi text-sm font-bold" style={{ color: 'var(--accent-primary)' }}>
              {totalProgress}%
            </span>
          </div>
          <p className="mt-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            {completedCourses} из {courses.length} курсов завершено
          </p>
          <div
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${totalProgress}%`, backgroundColor: 'var(--accent-primary)' }}
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              Этап: 3-я неделя
            </span>
            <span>Ментор: Д. Соколов</span>
          </div>
        </div>

        {/* Streak Card */}
        <div
          className="rounded-xl border p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Учебный стрик
            </span>
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--status-warning-bg)',
                color: 'var(--status-warning-text)',
              }}
            >
              <Flame className="h-3.5 w-3.5" />
              Активен
            </span>
          </div>
          <p className="font-mono-kpi mt-2 text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            {streakDays} дней подряд
          </p>
          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {WEEK_DAYS.map((day, idx) => {
              const active = idx < 6;
              return (
                <div key={day} className="flex flex-col items-center gap-1">
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-semibold"
                    style={{
                      backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-subtle)',
                      color: active ? '#FFFFFF' : 'var(--text-muted)',
                    }}
                  >
                    {active ? '✓' : '·'}
                  </span>
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    {day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* XP & Level Card */}
        <div
          className="rounded-xl border p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Опыт и уровень
            </span>
            <Trophy className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono-kpi text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {xp.toLocaleString('ru-RU')} XP
            </span>
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              / {nextLevelXp.toLocaleString('ru-RU')} XP
            </span>
          </div>
          <div
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${levelProgress}%`, backgroundColor: '#10B981' }}
            />
          </div>
          <p className="mt-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
            Уровень 4 · «Уверенный специалист»
          </p>
        </div>
      </div>

      {/* Badges Strip */}
      <div
        className="rounded-xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
        }}
      >
        <h3 className="mb-3 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          Достижения и бейджи
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {EMPLOYEE_BADGES.map((badge) => (
            <div
              key={badge.id}
              className={`flex items-center gap-3 rounded-lg border p-3 ${badge.earned ? '' : 'opacity-55'}`}
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
              }}
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                {renderBadgeIcon(badge.iconName)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {badge.title}
                </p>
                <p className="truncate text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Course Cards */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            Мои курсы и программы ({courses.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="sf-card flex flex-col justify-between border transition-shadow hover:shadow-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 text-[11px] font-medium"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {course.category}
                  </span>
                  <StatusBadge status={course.status} />
                </div>

                <h3 className="mt-3 text-base font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {course.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {course.description}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {course.durationHours} ч · {course.lessonsCount} уроков
                  </span>
                  <span className="font-mono-kpi font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    +{course.xpReward} XP
                  </span>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span style={{ color: 'var(--text-secondary)' }}>Прогресс</span>
                    <span className="font-mono-kpi font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {course.progress}%
                    </span>
                  </div>
                  <div
                    className="h-2 w-full overflow-hidden rounded-full"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  >
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${course.progress}%`,
                        backgroundColor:
                          course.status === 'Завершён'
                            ? '#10B981'
                            : course.status === 'Просрочен'
                            ? '#EF4444'
                            : 'var(--accent-primary)',
                      }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onStartLesson(course.id)}
                  className="sf-btn flex w-full items-center justify-center gap-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  <PlayCircle className="h-4 w-4" />
                  {course.status === 'Завершён' ? 'Повторить материал' : 'Продолжить урок'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
