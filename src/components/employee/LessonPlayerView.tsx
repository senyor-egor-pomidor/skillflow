import {track} from '../../data/analytics';
import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  FileText,
  HelpCircle,
  Play,
  Sparkles,
  Award,
} from 'lucide-react';
import { type Course, LESSON_QUIZ_QUESTIONS } from '../../data/mockData';
import { useAppState } from '../../context/appState';
import { EmptyStateCard, ErrorStateBanner, EmployeeCoursesSkeleton } from '../EdgeStateViews';

interface LessonPlayerViewProps {
  course: Course;
  onBack: () => void;
  onCompleteQuiz: (courseId: string, earnedXp: number) => Promise<boolean>;
  credited: boolean;
}

export const LessonPlayerView: React.FC<LessonPlayerViewProps> = ({
  course, credited,
  onBack,
  onCompleteQuiz,
}) => {
  const { edgeState, showToast } = useAppState();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const opened = React.useRef('');
  React.useEffect(() => {
    if (edgeState === 'default' && opened.current !== course.id) {
      track('course_opened', {course:course.id}); opened.current = course.id;
    }
  }, [course.id,edgeState]);
  if (edgeState === 'loading') {
    return <EmployeeCoursesSkeleton />;
  }

  if (edgeState === 'error') {
    return <ErrorStateBanner title="Не удалось загрузить материалы урока" />;
  }

  if (edgeState === 'empty') {
    return (
      <EmptyStateCard
        title="Материалы урока временно недоступны"
        description="Вернитесь к списку курсов или переключите состояние в Dev-панели."
        ctaLabel="К списку курсов"
        onCtaClick={onBack}
      />
    );
  }

  const modules =
    course.modules.length > 0
      ? course.modules
      : [
          {
            id: 'fallback-mod',
            title: 'Модуль 1. Основы и контрольный тест',
            lessons: [
              { id: 'f-1', title: 'Ключевые принципы и регламенты', durationMinutes: 15, type: 'theory' as const, completed: course.progress > 0 },
              { id: 'f-2', title: 'Контрольный мини-тест (3 вопроса)', durationMinutes: 10, type: 'quiz' as const, completed: course.progress === 100 },
            ],
          },
        ];

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (Object.keys(selectedAnswers).length === 0) track('learning_started',{course:course.id});
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const allAnswered = LESSON_QUIZ_QUESTIONS.every((q) => selectedAnswers[q.id] !== undefined);
  const correctCount = LESSON_QUIZ_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  const handleSubmitQuiz = async () => {
    if (!allAnswered) return;
    setQuizSubmitted(true);
    const earnedXp = correctCount === 3 ? 120 : 60;
    const awarded = await onCompleteQuiz(course.id, earnedXp);
    showToast(
      `Тест проверен: ${correctCount} из ${LESSON_QUIZ_QUESTIONS.length}`,
      awarded ? `Прогресс курса обновлён, начислено +${earnedXp} XP.` : 'Повторная проверка. Прогресс и XP уже учтены.'
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-80"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            color: 'var(--text-primary)',
          }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Назад к курсам
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            Прогресс курса:
          </span>
          <div className="flex items-center gap-2">
            <div className="h-2 w-28 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${course.progress}%`, backgroundColor: 'var(--accent-primary)' }}
              />
            </div>
            <span className="font-mono-kpi text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
              {course.progress}%
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sidebar: Module Structure */}
        <aside
          className="rounded-xl border p-4 lg:col-span-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Структура курса
          </p>
          <h2 className="mt-1 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            {course.title}
          </h2>

          <div className="mt-4 space-y-4">
            {modules.map((mod) => (
              <div key={mod.id} className="space-y-2">
                <p className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {mod.title}
                </p>
                <div className="space-y-1.5">
                  {mod.lessons.map((lesson) => {
                    const isQuiz = lesson.type === 'quiz';
                    const done = lesson.completed || (isQuiz && (credited || quizSubmitted));
                    return (
                      <div
                        key={lesson.id}
                        className="flex items-center justify-between gap-2 rounded-lg border p-2.5 text-xs"
                        style={{
                          backgroundColor: isQuiz ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                          borderColor: isQuiz ? 'rgba(79,70,229,0.3)' : 'var(--border-default)',
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                          )}
                          <span className="break-words font-medium" style={{ color: 'var(--text-primary)' }}>
                            {lesson.title}
                          </span>
                        </div>
                        <span className="font-mono-kpi flex shrink-0 items-center gap-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {lesson.type === 'video' && <Play className="h-3 w-3" />}
                          {lesson.type === 'theory' && <FileText className="h-3 w-3" />}
                          {lesson.type === 'quiz' && <HelpCircle className="h-3 w-3" />}
                          {lesson.durationMinutes}м
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content + Interactive Mini-Quiz */}
        <section
          className="space-y-6 rounded-xl border p-5 sm:p-6 lg:col-span-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          {/* Lesson Theory */}
          <div className="space-y-3 border-b pb-5" style={{ borderColor: 'var(--border-default)' }}>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent-ink)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Интерактивный урок + Мини-квиз
            </span>
            <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Стандарты работы, безопасность и контроль качества
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              В экосистеме SkillFlow каждый новый сотрудник проходит единый цикл адаптации: от настройки рабочего окружения и безопасной работы с секретами до правил ревью и обработки инцидентов.
            </p>
            <div
              className="rounded-xl border p-4 text-xs leading-relaxed"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-secondary)',
              }}
            >
              <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                Ключевые правила модуля:
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                <li>Секреты и токены доступа хранятся исключительно в корпоративном Vault-хранилище.</li>
                <li>Любое изменение в основной ветке требует 2 аппрувов, включая код-овнера модуля.</li>
                <li>При обнаружении уязвимости уровня High/Critical заводится Security-тикет с приоритетом P1.</li>
              </ul>
            </div>
          </div>

          {/* 3-Question Quiz */}
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                Мини-квиз для закрепления (3 вопроса)
              </h2>
              {quizSubmitted && (
                <span
                  className="font-mono-kpi inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--status-success-bg)',
                    color: 'var(--status-success-text)',
                  }}
                >
                  <Award className="h-3.5 w-3.5" />
                  Результат: {correctCount} / {LESSON_QUIZ_QUESTIONS.length}
                </span>
              )}
            </div>

            <div className="space-y-4">
              {LESSON_QUIZ_QUESTIONS.map((q, qIdx) => {
                const selected = selectedAnswers[q.id];
                const isCorrect = selected === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="rounded-xl border p-4"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-default)',
                    }}
                  >
                    <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="mt-3 space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = selected === optIdx;
                        let borderColor = 'var(--border-default)';
                        let bgColor = 'var(--bg-surface)';

                        if (isPicked && !quizSubmitted) {
                          borderColor = 'var(--accent-primary)';
                          bgColor = 'var(--accent-soft)';
                        } else if (quizSubmitted) {
                          if (optIdx === q.correctIndex) {
                            borderColor = 'var(--status-success-border)';
                            bgColor = 'var(--status-success-bg)';
                          } else if (isPicked && optIdx !== q.correctIndex) {
                            borderColor = 'var(--status-danger-border)';
                            bgColor = 'var(--status-danger-bg)';
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className="quiz-option flex min-h-11 w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-all"
                            style={{
                              borderColor,
                              backgroundColor: bgColor,
                              color: 'var(--text-primary)',
                            }}
                          >
                            <span
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold"
                              style={{
                                borderColor: isPicked ? 'var(--accent-primary)' : 'var(--border-default)',
                                backgroundColor: isPicked ? 'var(--accent-primary)' : 'transparent',
                                color: isPicked ? '#FFFFFF' : 'var(--text-secondary)',
                              }}
                            >
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <p
                        className="mt-3 rounded-lg px-3 py-2 text-xs"
                        style={{
                          backgroundColor: isCorrect ? 'var(--status-success-bg)' : 'var(--status-warning-bg)',
                          color: isCorrect ? 'var(--status-success-text)' : 'var(--status-warning-text)',
                        }}
                      >
                        {isCorrect ? 'Верно! ' : 'Пояснение: '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {allAnswered
                  ? 'Все ответы выбраны — можно проверить результат'
                  : 'Ответьте на все 3 вопроса, чтобы завершить урок'}
              </p>
              <button
                type="button"
                disabled={!allAnswered || quizSubmitted}
                onClick={handleSubmitQuiz}
                className="min-h-11 w-full rounded-lg px-5 py-2.5 text-sm font-semibold text-white sm:w-auto transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                {quizSubmitted ? 'Урок засчитан' : 'Проверить ответы и завершить'}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
