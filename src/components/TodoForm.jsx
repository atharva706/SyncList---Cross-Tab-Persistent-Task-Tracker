import { useState } from 'react';
import { useTodo } from '../contexts/index.js';
import { PRIORITIES } from '../utils/todoUtils.js';
import { PlusIcon } from './Icons.jsx';

const PRIORITY_PILL_ACTIVE = {
  high: 'bg-rose-600 text-white border-rose-600',
  medium: 'bg-amber-500 text-white border-amber-500',
  low: 'bg-slate-700 text-white border-slate-700 dark:bg-slate-600 dark:border-slate-600',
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
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4"
    >
      <div>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
          Create New Task
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Add a task with priority and optional deadline.
        </p>
      </div>

      <div>
        <label htmlFor="new-task-title" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
          Task title
        </label>
        <input
          id="new-task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
        />
      </div>

      <div>
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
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
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="new-task-due" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
          Due date <span className="text-slate-400 font-normal">(optional)</span>
        </label>
        <input
          id="new-task-due"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
        />
      </div>

      <button
        type="submit"
        disabled={!title.trim()}
        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-45 disabled:hover:bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors"
      >
        <PlusIcon className="w-4 h-4" />
        <span>Add Task</span>
      </button>
    </form>
  );
}

export default TodoForm;
