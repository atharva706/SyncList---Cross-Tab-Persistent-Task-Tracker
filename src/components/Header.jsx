import { useTheme, useTodo } from '../contexts/index.js';
import { CheckIcon, MoonIcon, SunIcon, UndoIcon } from './Icons.jsx';

export function Header({ stats }) {
  const { theme, toggleTheme } = useTheme();
  const { canUndo, undo } = useTodo();

  return (
    <header className="w-full border-b border-zinc-200/90 dark:border-zinc-800 bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md sticky top-0 z-20">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shadow-blue-600/20">
            <CheckIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
              Task Manager
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              React Context · useReducer · LocalStorage
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {stats.total > 0 && (
            <div className="hidden sm:flex items-center gap-2.5 mr-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 px-3 py-1.5 text-xs">
              <span className="text-zinc-600 dark:text-zinc-300 font-medium">
                {stats.completionRate}% complete
              </span>
              <div
                className="w-20 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden"
                role="progressbar"
                aria-valuenow={stats.completionRate}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Task completion progress"
              >
                <div
                  className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-300"
                  style={{ width: `${stats.completionRate}%` }}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            title="Undo last action"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <UndoIcon className="w-3.5 h-3.5" />
            <span>Undo</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            {theme === 'dark' ? (
              <SunIcon className="w-4 h-4 text-amber-400" />
            ) : (
              <MoonIcon className="w-4 h-4 text-blue-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;