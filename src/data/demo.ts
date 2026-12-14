import { COURSES, EMPLOYEES, type Employee, type Course } from './mockData';

export const STORAGE_KEY = 'skillflow.demo.v1';
export type Assignment = {employeeId: string; courseId: string; dueDate: string; comment: string};
type Quiz = {courseId: string; xp: number};
type Demo = {version: 1; assignments: Assignment[]; quizzes: Quiz[]};
export const initialDemo = (): Demo => ({version: 1, assignments: [], quizzes: []});

function knownCourse(id: string) { return COURSES.some(course => course.id === id); }
export function validDate(value: string) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.valueOf()) && date.toISOString().startsWith(value);
}

function validAssignment(a: Assignment) {
  return a && knownCourse(a.courseId) && EMPLOYEES.some(employee => employee.id === a.employeeId)
    && typeof a.comment === 'string' && validDate(a.dueDate);
}

export function decodeDemo(raw: string): Demo {
  const d = JSON.parse(raw);
  if (d?.version !== 1 || !Array.isArray(d.assignments) || !d.assignments.every(validAssignment)
      || new Set(d.assignments.map((a: Assignment) => a.employeeId + ':' + a.courseId)).size !== d.assignments.length
      || !Array.isArray(d.quizzes) || !d.quizzes.every((q: Quiz) => q && knownCourse(q.courseId) && [60,120].includes(q.xp))
      || new Set(d.quizzes.map((q: Quiz) => q.courseId)).size !== d.quizzes.length) throw Error('Некорректная версия данных');
  return d;
}

export function projectDemo(d: Demo) {
  const employees: Employee[] = structuredClone(EMPLOYEES);
  const learner = employees.find(e => e.id === 'emp-1')!;
  const courses: Course[] = structuredClone(COURSES);
  for (const assignment of d.assignments) {
    const employee = employees.find(e => e.id === assignment.employeeId)!;
    const course = courses.find(c => c.id === assignment.courseId)!;
    if (employee.courseHistory.some(item => item.courseId === course.id)) continue;
    employee.courseHistory.unshift({courseId: course.id, courseTitle: course.title, status: 'В процессе',
      progress: 0, dueDate: assignment.dueDate.split('-').reverse().join('.'), comment: assignment.comment});
    if (employee === learner) {
      for (const module of course.modules) for (const lesson of module.lessons) lesson.completed = false;
    }
  }
  for (const course of courses) {
    let entry = learner.courseHistory.find(item => item.courseId === course.id);
    if (entry) Object.assign(course, {progress: entry.progress, status: entry.status, dueDate: entry.dueDate, comment: entry.comment});
    const quiz = d.quizzes.find(q => q.courseId === course.id);
    if (!quiz) continue;
    if (!entry) {
      entry = {courseId: course.id, courseTitle: course.title, progress: course.progress, status: course.status, dueDate: course.dueDate};
      learner.courseHistory.push(entry);
    }
    const completed = Math.round(course.progress * course.lessonsCount / 100);
    course.progress = Math.min(100, Math.round((completed + 1) * 100 / course.lessonsCount));
    if (course.progress === 100) course.status = 'Завершён';
    for (const module of course.modules) for (const lesson of module.lessons) if (lesson.type === 'quiz') lesson.completed = true;
    Object.assign(entry, {progress: course.progress, status: course.status});
    learner.xp += quiz.xp;
  }
  for (const employee of employees) {
    if (employee === learner || d.assignments.some(a => a.employeeId === employee.id)) {
      employee.progress = Math.round(employee.courseHistory.reduce((sum,c) => sum + c.progress,0) / employee.courseHistory.length);
      employee.status = employee.overdueCourses ? 'Просрочен' : employee.progress === 100 ? 'Завершён' : 'В процессе';
    }
  }
  return {employees, courses, learner};
}
