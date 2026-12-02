export const PRIORITIES = {
  high: { value: 'high', label: 'High' },
  medium: { value: 'medium', label: 'Medium' },
  low: { value: 'low', label: 'Low' },
};

export function getTodayISO(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isOverdue(todo, todayISO = getTodayISO()) {
  return Boolean(!todo.completed && todo.dueDate && todo.dueDate < todayISO);
}

export function formatDueDate(dueDate, todayISO = getTodayISO()) {
  if (!dueDate) return '';
  if (dueDate === todayISO) return 'Today';

  const [y, m, d] = dueDate.split('-').map(Number);
  if (!y || !m || !d) return dueDate;

  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Normalize a todo object and migrate legacy `{ id, todo, completed }` records.
 */
export function normalizeTodo(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const rawTitle = typeof raw.title === 'string' ? raw.title : typeof raw.todo === 'string' ? raw.todo : '';
  const title = rawTitle.trim();
  if (!title) return null;

  return {
    id: raw.id != null ? String(raw.id) : String(Date.now()),
    title,
    completed: Boolean(raw.completed),
    priority: PRIORITIES[raw.priority] ? raw.priority : 'medium',
    dueDate: typeof raw.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.dueDate) ? raw.dueDate : null,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
  };
}

export function filterTodos(todos, { status = 'all', priority = 'all', search = '' }) {
  const query = search.trim().toLowerCase();

  return todos.filter((todo) => {
    if (status === 'active' && todo.completed) return false;
    if (status === 'completed' && !todo.completed) return false;
    if (priority !== 'all' && todo.priority !== priority) return false;
    if (query && !todo.title.toLowerCase().includes(query)) return false;
    return true;
  });
}

export function getTodoStats(todos) {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = total - completed;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  return { total, active, completed, completionRate };
}
