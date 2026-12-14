import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  Plus,
  Menu,
  X,
  Briefcase,
  UserCheck,
} from 'lucide-react';
import { COURSES, type Employee } from '../data/mockData';
import { useAppState } from '../context/appState';
import { ManagerDashboard } from '../components/manager/ManagerDashboard';
import { EmployeesTable } from '../components/manager/EmployeesTable';
import { EmployeeDrawer } from '../components/manager/EmployeeDrawer';
import { AssignTrainingModal } from '../components/manager/AssignTrainingModal';
import { MyLearningView } from '../components/employee/MyLearningView';
import { LessonPlayerView } from '../components/employee/LessonPlayerView';

import {useDialog} from '../components/common/useDialog';
import {projectDemo, type Assignment} from '../data/demo';
import {useDemo, assign, finish, resetDemo} from '../context/useDemo';

type ManagerTab = 'dashboard' | 'employees';
type EmployeeTab = 'learning' | 'lesson';

export const AppModulePage: React.FC = () => {
  const { role, setRole, showToast } = useAppState();

  const { data, warning } = useDemo();
  const { employees, courses, learner } = React.useMemo(() => projectDemo(data), [data]);

  const [managerTab, setManagerTab] = useState<ManagerTab>('dashboard');
  const [employeeTab, setEmployeeTab] = useState<EmployeeTab>('learning');
  const [activeCourseId, setActiveCourseId] = useState<string>(COURSES[0].id);

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [preselectedEmployeeId, setPreselectedEmployeeId] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  React.useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [role, managerTab, employeeTab]);

  const viewTitle = React.useRef<HTMLHeadingElement>(null);
  const openEmployees = () => {
    setManagerTab('employees');
    requestAnimationFrame(() => viewTitle.current?.focus());
  };
  const menuRef = useDialog(mobileMenuOpen, () => setMobileMenuOpen(false));

  const openAssignModal = (empId?: string) => {
    setPreselectedEmployeeId(empId);
    setAssignModalOpen(true);
  };

  const handleAssignTraining = async (payload: Assignment) => {
    if (!await assign(payload)) return 'Этот курс уже есть в истории сотрудника.';
    setAssignModalOpen(false);
    showToast('Обучение назначено', employees.find(e => e.id === payload.employeeId)?.name);
    return '';
  };

  const handleStartLesson = (courseId: string) => {
    setActiveCourseId(courseId);
    setEmployeeTab('lesson');
  };

  const activeCourse = courses.find((c) => c.id === activeCourseId) ?? courses[0];

  const managerNavItems = [
    { id: 'dashboard' as const, label: 'Дашборд', icon: LayoutDashboard },
    { id: 'employees' as const, label: 'Сотрудники', icon: Users },
  ];

  const employeeNavItems = [
    { id: 'learning' as const, label: 'Моё обучение', icon: GraduationCap },
    { id: 'lesson' as const, label: 'Прохождение урока', icon: BookOpen },
  ];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        {/* Role Indicator */}
        <div
          className="rounded-xl border p-3"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-default)',
          }}
        >
          <p className="text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Текущая роль
          </p>
          <div role="group" aria-label="Роль пользователя" className="mt-2 grid grid-cols-2 gap-1 rounded-lg p-1" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <button
              type="button"
              aria-pressed={role === 'manager'}
              onClick={() => setRole('manager')}
              className="flex items-center justify-center min-h-9 gap-1 rounded-md py-1.5 text-[11px] font-semibold transition-all"
              style={{
                backgroundColor: role === 'manager' ? 'var(--bg-surface)' : 'transparent',
                color: role === 'manager' ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              <Briefcase className="h-3 w-3" />
              HR / Лид
            </button>
            <button
              type="button"
              aria-pressed={role === 'employee'}
              onClick={() => setRole('employee')}
              className="flex items-center justify-center min-h-9 gap-1 rounded-md py-1.5 text-[11px] font-semibold transition-all"
              style={{
                backgroundColor: role === 'employee' ? 'var(--bg-surface)' : 'transparent',
                color: role === 'employee' ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              <UserCheck className="h-3 w-3" />
              Сотрудник
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav aria-label="Разделы продукта" className="space-y-1">
          <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            {role === 'manager' ? 'Управление обучением' : 'Кабинет сотрудника'}
          </p>
          {role === 'manager'
            ? managerNavItems.map((item) => {
                const Icon = item.icon;
                const active = managerTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setManagerTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                      color: active ? 'var(--accent-ink)' : 'var(--text-secondary)',
                    }}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })
            : employeeNavItems.map((item) => {
                const Icon = item.icon;
                const active = employeeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setEmployeeTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                      color: active ? 'var(--accent-ink)' : 'var(--text-secondary)',
                    }}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
        </nav>

        {role === 'manager' && (
          <button
            type="button"
            onClick={() => {
              openAssignModal();
              setMobileMenuOpen(false);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            <Plus className="h-4 w-4" />
            Назначить обучение
          </button>
        )}
      </div>

      {/* Profile Footer */}
      <div
        className="flex items-center gap-3 rounded-xl border p-3"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-default)',
        }}
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: role === 'manager' ? '#4F46E5' : '#0369A1' }}
        >
          {role === 'manager' ? 'НО' : 'АС'}
        </span>
        <div className="min-w-0">
          <p className="break-words text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
            {role === 'manager' ? 'Наталья Орлова' : 'Алексей Смирнов'}
          </p>
          <p className="break-words text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            {role === 'manager' ? 'Head of People & L&D' : 'Senior Frontend-разработчик'}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-[1440px]">
      {/* Desktop Sidebar */}
      <aside
        className="hidden w-64 shrink-0 border-r lg:block"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
        }}
      >
        {renderSidebarContent()}
      </aside>

      {/* Mobile Slide-over Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside
            ref={menuRef} role="dialog" aria-modal="true" aria-label="Меню SkillFlow" tabIndex={-1}
            className="relative z-10 h-full w-72 overflow-y-auto border-r"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-default)',
            }}
          >
            <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: 'var(--border-default)' }}>
              <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                Меню SkillFlow
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Закрыть меню"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="h-[calc(100%-3rem)]">{renderSidebarContent()}</div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <main className="min-w-0 flex-1 px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-5 sm:px-6 lg:pb-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs"><span>Демо · данные в этом браузере</span><button type="button" className="min-h-7 underline" onClick={async () => { if (window.confirm('Сбросить назначения, комментарии и результаты тестов в этом браузере?')) { await resetDemo(); setEmployeeTab('learning'); } }}>Сбросить демоданные</button></div>
          {warning && <p role="alert">{warning}</p>}
        {/* Page Title Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Открыть меню"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border lg:hidden"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-primary)',
              }}
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <h1 ref={viewTitle} tabIndex={-1} className="text-xl font-bold tracking-tight sm:text-2xl" style={{ color: 'var(--text-primary)' }}>
                {role === 'manager'
                  ? managerTab === 'dashboard'
                    ? 'Аналитика онбординга'
                    : 'Сотрудники и прогресс'
                  : employeeTab === 'learning'
                  ? 'Моё обучение'
                  : 'Прохождение урока'}
              </h1>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                {role === 'manager'
                  ? 'Мониторинг адаптации, рисков и эффективности команд'
                  : 'Персональный трек онбординга, достижения и интерактивные задания'}
              </p>
            </div>
          </div>

          {role === 'manager' && managerTab === 'dashboard' && (
            <button
              type="button"
              onClick={() => openAssignModal()}
              className="sf-btn inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 sm:text-sm"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              <Plus className="h-4 w-4" />
              Назначить обучение
            </button>
          )}
        </div>

        {/* Active View */}
        {role === 'manager' ? (
          managerTab === 'dashboard' ? (
            <ManagerDashboard
              onOpenEmployees={openEmployees}
              employees={employees}
              onSelectEmployee={setSelectedEmployee}
              onOpenAssignModal={openAssignModal}
            />
          ) : (
            <EmployeesTable
              employees={employees}
              onSelectEmployee={setSelectedEmployee}
              onOpenAssignModal={() => openAssignModal()}
            />
          )
        ) : employeeTab === 'learning' ? (
          <MyLearningView
              assignedIds={learner.courseHistory.map(item => item.courseId)}
            courses={courses}
            xp={learner.xp}
            streakDays={learner.streakDays}
            onStartLesson={handleStartLesson}
          />
        ) : (
          <LessonPlayerView
            course={activeCourse}
            onBack={() => setEmployeeTab('learning')}
            onCompleteQuiz={finish}
              credited={data.quizzes.some(q => q.courseId === activeCourse.id)}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Мобильная навигация"
        className="product-navigation fixed bottom-0 left-0 right-0 z-40 flex min-h-16 items-stretch border-t pb-[env(safe-area-inset-bottom)] lg:hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
        }}
      >
        {role === 'manager'
          ? managerNavItems.map((item) => {
              const Icon = item.icon;
              const active = managerTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setManagerTab(item.id)}
                  aria-current={active ? "page" : undefined}
                  className="flex min-h-16 flex-1 flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] font-semibold focus-visible:outline-offset-[-4px] aria-[current=page]:bg-[var(--accent-soft)]"
                  style={{ color: active ? 'var(--accent-ink)' : 'var(--text-secondary)' }}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              );
            })
          : employeeNavItems.map((item) => {
              const Icon = item.icon;
              const active = employeeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEmployeeTab(item.id)}
                  aria-current={active ? "page" : undefined}
                  className="flex min-h-16 flex-1 flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] font-semibold focus-visible:outline-offset-[-4px] aria-[current=page]:bg-[var(--accent-soft)]"
                  style={{ color: active ? 'var(--accent-ink)' : 'var(--text-secondary)' }}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              );
            })}
      </nav>

      {/* Employee Details Slide-over Drawer */}
      <EmployeeDrawer
        employee={employees.find(employee => employee.id === selectedEmployee?.id) ?? null}
        onClose={() => setSelectedEmployee(null)}
        onAssignCourse={(empId) => {
          setSelectedEmployee(null);
          openAssignModal(empId);
        }}
      />

      {/* Assign Training Modal */}
      {assignModalOpen && <AssignTrainingModal
        isOpen={assignModalOpen}
        employees={employees}
        preselectedEmployeeId={preselectedEmployeeId}
        onClose={() => setAssignModalOpen(false)}
        onAssign={handleAssignTraining}
      />}
    </div>
  );
};
