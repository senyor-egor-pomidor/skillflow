/** Local interaction log. No network, identifiers, answers or form values. */
type Variant = 'A' | 'B';
type Events = {
  landing_opened: Record<string, never>;
  cta_clicked: {destination: 'app' | 'system' | 'form'; variant: Variant};
  roi_changed: {parameter: 'hires' | 'salary' | 'weeks'};
  role_switched: {role: 'manager' | 'employee'};
  course_assigned: {course: string};
  course_opened: {course: string};
  learning_started: {course: string};
  quiz_completed: {course: string; credited: boolean};
  course_completed: {course: string};
  scenario_error: {reason: 'duplicate' | 'invalid_form' | 'invalid_assignment' | 'storage_write'};
  demo_form_completed: Record<string, never>;
};
const key = 'skillflow.analytics.session.v1';
export function track<K extends keyof Events>(name: K, properties: Events[K]) {
  if ('course' in properties && !/^crs-[1-8]$/.test(String(properties.course))) return;
  try {
    const raw = JSON.parse(sessionStorage.getItem(key) ?? '[]');
    const events = Array.isArray(raw) ? raw.slice(-499) : [];
    events.push({version: 1, source: 'local_interaction', at: Date.now(), name, properties});
    sessionStorage.setItem(key, JSON.stringify(events));
  } catch { /* Analytics storage is optional and cannot interrupt learning. */ }
}
