import { useDeferredValue, useMemo, useState } from 'react';
import { ThemeProvider, TodoProvider, useTodo } from './contexts/index.js';
import { Header, TodoFilters, TodoForm, TodoItem } from './components/index.js';
import { filterTodos, getTodoStats } from './utils/todoUtils.js';

const INITIAL_FILTERS = {
  status: 'all',
  priority: 'all',
  search: '',
};

function TodoWorkspace() {
  const { todos } = useTodo();
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  // Defer search filtering so typing stays responsive even on larger lists
  const deferredSearch = useDeferredValue(filters.search);

  const visibleTodos = useMemo(
    () => filterTodos(todos, { ...filters, search: deferredSearch }),
    [todos, filters, deferredSearch]
  );

  const stats = useMemo(() => getTodoStats(todos), [todos]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/80 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Header stats={stats} />

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Panel: Task Creation & Overview */}
          <aside className="lg:col-span-4 xl:col-span-4 space-y-5 lg:sticky lg:top-22">
            <TodoForm />

            <section
              aria-label="Task summary"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Overview
                </h2>
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {stats.completionRate}% done
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
                  style={{ width: `${stats.completionRate}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 p-3">
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{stats.total}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Total</p>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 p-3">
                  <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{stats.active}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Active</p>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 p-3">
                  <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{stats.completed}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Done</p>
                </div>
              </div>
            </section>
          </aside>

          {/* Right Panel: Filters & Task List */}
          <section
            aria-label="Task list"
            className="lg:col-span-8 xl:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs min-h-[420px] lg:min-h-[calc(100vh-7.5rem)] flex flex-col"
          >
            <TodoFilters filters={filters} onChange={setFilters} stats={stats} />

            {todos.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-14 text-center">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  Your task list is empty
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Use the form on the left to add your first task.
                </p>
              </div>
            ) : visibleTodos.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-14 text-center">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  No tasks match your current filters
                </p>
                <button
                  type="button"
                  onClick={() => setFilters(INITIAL_FILTERS)}
                  className="mt-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 px-3 py-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 transition-colors"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <ul className="mt-4 space-y-2.5" aria-label="Tasks">
                {visibleTodos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} />
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <TodoWorkspace />
      </TodoProvider>
    </ThemeProvider>
  );
}

export default App;
