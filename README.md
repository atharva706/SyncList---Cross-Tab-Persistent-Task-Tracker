# Task Manager — React Context + `useReducer` + `localStorage`

A clean, practical task management app focused on idiomatic **React.js** patterns, predictable state updates, and responsive performance.

## React Concepts Demonstrated

- **Context API + `useReducer` (`src/contexts/TodoProvider.jsx`, `src/contexts/todoReducer.js`)**: Centralized, immutable state updates with lazy initialization from `localStorage`, bounded **Undo history**, and cross-tab `storage` event synchronization.
- **Re-render Optimization (`useMemo`, `useCallback`, `React.memo`)**: Memoized Context `value` and action callbacks prevent unnecessary consumer re-renders, while `React.memo` keeps individual `TodoItem` rows isolated.
- **Non-blocking Search (`useDeferredValue`)**: Search input updates immediately while list filtering yields smoothly via React's `useDeferredValue`.
- **Reusable Custom Hooks (`src/hooks/useLocalStorage.js`)**: Encapsulates `localStorage` serialization, error handling, and multi-tab sync (used for dark/light theme persistence).
- **Imperative Focus (`useRef`) & Accessibility**: Auto-focuses the inline edit field with `useRef`, supports `Enter`/`Escape` keyboard editing, and uses semantic ARIA attributes.
- **Legacy Schema Migration & Unit Tests**: Automatically normalizes legacy `{ id, todo, completed }` records and verifies reducer/filter logic with `node:test`.

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx          # Title, progress bar, undo button, theme toggle
│   ├── TodoForm.jsx        # Controlled form (title, priority, due date)
│   ├── TodoFilters.jsx     # Search, status tabs, priority filter, clear completed
│   ├── TodoItem.jsx        # Memoized item with useRef inline editing
│   └── Icons.jsx
├── contexts/
│   ├── TodoProvider.jsx    # Context + useReducer + localStorage + cross-tab sync
│   ├── ThemeProvider.jsx   # Dark/light theme state
│   └── todoReducer.js      # Pure reducer + undo stack
├── hooks/
│   └── useLocalStorage.js  # Reusable localStorage + storage event hook
├── utils/
│   └── todoUtils.js        # Filtering, stats, date helpers, schema migration
└── tests/
    └── todoReducer.test.js # Unit tests via node:test
```

## Scripts

```bash
npm run dev     # Start Vite dev server
npm test        # Run unit tests (node --test)
npm run lint    # Run ESLint
npm run build   # Build production bundle
```
