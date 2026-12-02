# SyncList — Cross-Tab Persistent Task Tracker

A clean, responsive task management workspace built with **React 19**, **Context API + `useReducer`**, **Tailwind CSS v4**, and **Browser `localStorage`**—featuring bounded undo history, real-time cross-tab synchronization, and non-blocking search.

---

## Features

- **Task Management (CRUD):** Create tasks with **High / Medium / Low** priority levels and optional due dates (`Today` and `Overdue` indicators).
- **Inline Editing & Keyboard Shortcuts:** Click the edit icon or **double-click** any task title to edit inline—auto-focused via `useRef`, press `Enter` to save or `Escape` to cancel.
- **20-Step Undo History:** Revert accidental additions, edits, toggles, deletions, or bulk clears with a bounded undo stack (`MAX_UNDO_HISTORY = 20`).
- **Cross-Tab `localStorage` Sync:** Automatically persists tasks (`todos`) and theme preference (`todo_theme`) and syncs updates across open browser tabs in real time via the `storage` event.
- **Filtering & Non-Blocking Search:** Filter by status (`All`, `Active`, `Completed`), priority, and keyword search powered by React's `useDeferredValue`.
- **Progress Overview:** Live completion percentage bar in the header and overview panel tracking Total, Active, and Completed counts.
- **Dark / Light Theme:** Smooth dark/light mode toggle persisted via a reusable `useLocalStorage` hook.
- **Legacy Schema Migration:** Automatically normalizes legacy `{ id, todo, completed }` objects stored in `localStorage` into the current schema.

---

## Tech Stack

- **UI Library:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 8](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **State Management:** React Context API + `useReducer`
- **Linting:** ESLint 10 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **Testing:** Node.js built-in test runner (`node --test`)

---

## Architecture & React Patterns

- **Centralized Reducer State (`src/contexts/TodoProvider.jsx`, `src/contexts/todoReducer.js`):** Uses lazy `useReducer` initialization from `localStorage`, pure immutable state transitions, a 20-step `past` history stack, and `SYNC_STORAGE` actions for multi-tab consistency.
- **Render Optimization (`useMemo`, `useCallback`, `React.memo`):** Action callbacks and the Context `value` object are memoized to avoid unnecessary consumer re-renders, while `TodoItem` is wrapped in `React.memo`.
- **Responsive Search (`useDeferredValue`):** Keeps search input typing immediate while deferring list filtering in `TodoWorkspace`.
- **Reusable Hook (`src/hooks/useLocalStorage.js`):** Encapsulates JSON serialization, quota/private-mode error handling, and cross-tab `storage` listeners.
- **Accessibility:** Semantic landmarks, `role="progressbar"` / `role="tablist"` attributes, and descriptive `aria-label`s across interactive controls.

---

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx          # App bar, completion progress bar, undo button, theme toggle
│   ├── TodoForm.jsx        # Controlled form (title, priority pills, optional due date)
│   ├── TodoFilters.jsx     # Search input, priority dropdown, status tabs, clear completed
│   ├── TodoItem.jsx        # Memoized task card with useRef inline editing
│   ├── Icons.jsx           # Lightweight inline SVG icons
│   └── index.js
├── contexts/
│   ├── TodoProvider.jsx    # Todo state, localStorage persistence & cross-tab sync
│   ├── ThemeProvider.jsx   # Dark/light theme state & DOM class syncing
│   ├── todoReducer.js      # Pure reducer actions & bounded undo history
│   ├── todoContext.js      # TodoContext & useTodo hook
│   ├── themeContext.js     # ThemeContext & useTheme hook
│   └── index.js
├── hooks/
│   └── useLocalStorage.js  # Reusable localStorage + storage event hook
├── utils/
│   └── todoUtils.js        # Filtering, stats, due-date formatting, schema normalization
├── tests/
│   └── todoReducer.test.js # Unit tests for reducer, undo cap, filtering & migration
├── App.jsx                 # Workspace layout & provider composition
├── index.css               # Tailwind CSS v4 entry
└── main.jsx                # React root mount
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (20+ recommended for `node --test`)
- **npm**

### Installation

```bash
git clone https://github.com/atharva706/SyncList---Cross-Tab-Persistent-Task-Tracker.git
cd SyncList---Cross-Tab-Persistent-Task-Tracker
npm install
```

### Available Scripts

```bash
npm run dev      # Start Vite development server
npm test         # Run unit tests via node --test
npm run lint     # Run ESLint across the project
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
```

---

## Deployment (Vercel)

This project is pre-configured for zero-config deployment on **Vercel**:

1. Push the repository to GitHub (keep `dist/` out of git—Vercel builds it automatically).
2. Import the repository in [Vercel](https://vercel.com/).
3. Keep the auto-detected **Vite** preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. No environment variables are required.
