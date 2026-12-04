import { useTodo } from '../contexts/index.js';
import { PRIORITIES } from '../utils/todoUtils.js';
import { SearchIcon, XIcon } from './Icons.jsx';

const STATUS_TABS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function TodoFilters({ filters, onChange, stats }) {
  const { clearCompleted } = useTodo();

  const counts = {
    all: stats.total,
    active: stats.active,
    completed: stats.completed,
  };

  return (
    <div className="space-y-3 pb-4 border-b border-zinc-200/80 dark:border-zinc-800">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <SearchIcon className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange((prev) => ({ ...prev, search: e.target.value }))}
            placeholder="Search tasks..."
            aria-label="Search tasks"
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700/80 bg-zinc-50 dark:bg-zinc-950/70 pl-9 pr-8 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 dark:focus:border-blue-400"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onChange((prev) => ({ ...prev, search: '' }))}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              <XIcon className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <select
          value={filters.priority}
          onChange={(e) => onChange((prev) => ({ ...prev, priority: e.target.value }))}
          aria-label="Filter by priority"
          className="rounded-xl border border-zinc-200 dark:border-zinc-700/80 bg-zinc-50 dark:bg-zinc-950/70 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 dark:focus:border-blue-400"
        >
          <option value="all">All Priorities</option>
          {Object.values(PRIORITIES).map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Filter tasks by status"
          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 p-1"
        >
          {STATUS_TABS.map((tab) => {
            const active = filters.status === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChange((prev) => ({ ...prev, status: tab.value }))}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                }`}
              >
                <span>{tab.label}</span>
                <span className={active ? 'text-blue-100' : 'text-zinc-400'}>
                  {counts[tab.value]}
                </span>
              </button>
            );
          })}
        </div>

        {stats.completed > 0 && (
          <button
            type="button"
            onClick={clearCompleted}
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
          >
            Clear completed ({stats.completed})
          </button>
        )}
      </div>
    </div>
  );
}

export default TodoFilters;