import { useState } from 'react';
import { useTodo } from '../contexts/index.js';
import { PRIORITIES } from '../utils/todoUtils.js';
import { PlusIcon } from './Icons.jsx';

const PRIORITY_PILL_ACTIVE = {
  high: 'bg-rose-600 text-white border-rose-600',
  medium: 'bg-amber-600 text-white border-amber-600',
  low: 'bg-zinc-700 text-white border-zinc-700 dark:bg-zinc-600 dark:border-zinc-600',
};

export function TodoForm() {
  const { addTodo } = useTodo();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    addTodo({
      title: trimmed,
      priority,
      dueDate: dueDate || null,
      completed: false,
    });

    setTitle('');
    setDueDate('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs space-y-4"
    >
      <div>
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          Create New Task
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Add a task with priority and optional deadline.
        </p>
      </div>

      <div>
        <label htmlFor="new-task-title" className="block text-xs font-medium text-zinc-600 dark:text-zinc-300 mb-1.5">
          Task title
        </label>
        <input
          id="new-task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700/80 bg-zinc-50 dark:bg-zinc-950/70 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 dark:focus:border-blue-400"
        />
      </div>

      <div>
        <span className="block text-xs font-medium text-zinc-600 dark:text-zinc-300 mb-1.5">
          Priority
        </span>
        <div className="grid grid-cols-3 gap-2">
          {Object.values(PRIORITIES).map((item) => {
            const active = priority === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setPriority(item.value)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? PRIORITY_PILL_ACTIVE[item.value]
                    : 'border-zinc-200 dark:border-zinc-700/80 bg-zinc-50 dark:bg-zinc-950/70 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="new-task-due" className="block text-xs font-medium text-zinc-600 dark:text-zinc-300 mb-1.5">
          Due date <span className="text-zinc-400 font-normal">(optional)</span>
        </label>
        <input
          id="new-task-due"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700/80 bg-zinc-50 dark:bg-zinc-950/70 px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 dark:focus:border-blue-400"
        />
      </div>

      <button
        type="submit"
        disabled={!title.trim()}
        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-45 disabled:hover:bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors"
      >
        <PlusIcon className="w-4 h-4" />
        <span>Add Task</span>
      </button>
    </form>
  );
}

export default TodoForm;