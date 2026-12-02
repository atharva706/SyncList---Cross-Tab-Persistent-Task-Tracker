import { memo, useEffect, useRef, useState } from 'react';
import { useTodo } from '../contexts/index.js';
import { PRIORITIES, formatDueDate, isOverdue } from '../utils/todoUtils.js';
import { CalendarIcon, CheckIcon, EditIcon, TrashIcon } from './Icons.jsx';

const PRIORITY_BADGES = {
  high: 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30',
  medium: 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
  low: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700',
};

export const TodoItem = memo(function TodoItem({ todo }) {
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(todo.title);
  const [draftPriority, setDraftPriority] = useState(todo.priority);
  const [draftDueDate, setDraftDueDate] = useState(todo.dueDate || '');
  const editInputRef = useRef(null);

  // Move keyboard focus directly into the edit input when editing starts
  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
    }
  }, [isEditing]);

  const startEditing = () => {
    setDraftTitle(todo.title);
    setDraftPriority(todo.priority);
    setDraftDueDate(todo.dueDate || '');
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) return;
    updateTodo(todo.id, {
      title: trimmed,
      priority: draftPriority,
      dueDate: draftDueDate || null,
    });
    setIsEditing(false);
  };

  const overdue = isOverdue(todo);

  return (
    <li
      className={`rounded-2xl border p-3.5 transition-colors ${
        todo.completed
          ? 'border-slate-200/70 dark:border-slate-800/60 bg-slate-100/60 dark:bg-slate-950/30'
          : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 hover:border-slate-300 dark:hover:border-slate-700'
      }`}
    >
      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-2.5">
          <input
            ref={editInputRef}
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setIsEditing(false);
            }}
            aria-label="Edit task title"
            className="w-full rounded-xl border border-indigo-400 dark:border-indigo-500/60 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <select
                value={draftPriority}
                onChange={(e) => setDraftPriority(e.target.value)}
                aria-label="Edit priority"
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-slate-800 dark:text-slate-200"
              >
                {Object.values(PRIORITIES).map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={draftDueDate}
                onChange={(e) => setDraftDueDate(e.target.value)}
                aria-label="Edit due date"
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-slate-800 dark:text-slate-200"
              />
            </div>

            <div className="flex items-center gap-1.5 ml-auto">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="rounded-lg px-2.5 py-1 font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!draftTitle.trim()}
                className="rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 px-3 py-1 font-medium text-white"
              >
                Save
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => toggleComplete(todo.id)}
            aria-label={todo.completed ? `Mark "${todo.title}" active` : `Mark "${todo.title}" completed`}
            className={`mt-0.5 flex items-center justify-center w-5 h-5 rounded-md border shrink-0 transition-colors ${todo.completed
              ? 'bg-emerald-500 border-emerald-500 text-white'
              : 'border-slate-300 dark:border-slate-600 hover:border-indigo-500'
              }`}
          >
            {todo.completed && <CheckIcon className="w-3.5 h-3.5" />}
          </button>

          <div className="flex-1 min-w-0">
            <p
              onDoubleClick={startEditing}
              className={`text-sm font-medium break-words ${todo.completed
                ? 'line-through text-slate-400 dark:text-slate-500'
                : 'text-slate-900 dark:text-slate-100'
                }`}
            >
              {todo.title}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 mt-1.5 text-[11px]">
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 font-medium ${PRIORITY_BADGES[todo.priority]}`}
              >
                {PRIORITIES[todo.priority].label}
              </span>

              {todo.dueDate && (
                <span
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-medium ${overdue
                    ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                >
                  <CalendarIcon className="w-3 h-3" />
                  <span>
                    {overdue ? `Overdue · ${formatDueDate(todo.dueDate)}` : formatDueDate(todo.dueDate)}
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={startEditing}
              aria-label={`Edit "${todo.title}"`}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
            >
              <EditIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => deleteTodo(todo.id)}
              aria-label={`Delete "${todo.title}"`}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
            >
              <TrashIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </li>
  );
});

export default TodoItem;
