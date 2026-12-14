import {track} from '../data/analytics';
import {useSyncExternalStore} from 'react';
import {initialDemo, decodeDemo, STORAGE_KEY, type Assignment, projectDemo} from '../data/demo';

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return {data: raw === null ? initialDemo() : decodeDemo(raw), warning: ''};
  } catch {
    return {data: initialDemo(), warning: 'Хранилище недоступно или повреждено. Изменения действуют в этой вкладке. Для восстановления используйте сброс.'};
  }
}
let snapshot = load();
const listeners = new Set<() => void>();
function notify() { for (const listener of listeners) listener(); }
window.addEventListener('storage', event => {
  if (event.key === STORAGE_KEY || event.key === null) { snapshot = load(); notify(); }
});
function subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; }
export function useDemo() { return useSyncExternalStore(subscribe, () => snapshot); }
function save(data: typeof snapshot.data) {
  let warning = snapshot.warning;
  if (!warning) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    catch { track('scenario_error',{reason:'storage_write'}); warning = 'Сохранение недоступно. Изменения действуют в этой вкладке.'; }
  }
  snapshot = {data, warning}; notify();
}
// Serialize read/modify/write across tabs when Web Locks are available.
async function update<T>(change: () => T): Promise<T> {
  const run = () => {
    if (!snapshot.warning) snapshot = load();
    return change();
  };
  if (navigator.locks) return navigator.locks.request(STORAGE_KEY, run);
  return run();
}
export function assign(a: Assignment) {
  return update(() => {
    const {employees} = projectDemo(snapshot.data);
    const employee = employees.find(e => e.id === a.employeeId);
    if (!employee) return false;
    if (employee.courseHistory.some(item => item.courseId === a.courseId)) {track('scenario_error',{reason:'duplicate'}); return false;}
    save({...snapshot.data, assignments: [...snapshot.data.assignments, a]});
    track('course_assigned',{course:a.courseId});
    return true;
  });
}
export function finish(courseId: string, xp: number) {
  return update(() => {
    const course = projectDemo(snapshot.data).courses.find(c => c.id === courseId);
    if (!course) return false;
    if (course.progress === 100 || snapshot.data.quizzes.some(q => q.courseId === courseId)) {track('quiz_completed',{course:courseId,credited:false}); return false;}
    save({...snapshot.data, quizzes: [...snapshot.data.quizzes, {courseId,xp}]});
    track('quiz_completed',{course:courseId,credited:true});
    if(projectDemo(snapshot.data).courses.find(c=>c.id===courseId)?.progress===100)track('course_completed',{course:courseId});
    return true;
  });
}
export function resetDemo() {
  return update(() => {
    try { localStorage.removeItem(STORAGE_KEY); snapshot = {data: initialDemo(), warning: ''}; }
    catch { snapshot = {data: initialDemo(), warning: 'Текущая сессия сброшена. Удалить сохранение из браузера не удалось.'}; }
    notify();
  });
}
