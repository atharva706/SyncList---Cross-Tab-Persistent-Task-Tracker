import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { TodoContext } from './todoContext.js';
import { ACTIONS, createInitialState, todoReducer } from './todoReducer.js';

const STORAGE_KEY = 'todos';

function readTodosFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function TodoProvider({ children }) {
  // Lazy initializer reads localStorage once on mount
  const [state, dispatch] = useReducer(
    todoReducer,
    undefined,
    () => createInitialState(readTodosFromStorage())
  );

  // Sync changes to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos));
    } catch {
      // Ignore storage quota or private-mode write errors
    }
  }, [state.todos]);

  // Keep open browser tabs synchronized
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== STORAGE_KEY) return;
      try {
        const parsed = event.newValue ? JSON.parse(event.newValue) : [];
        dispatch({ type: ACTIONS.SYNC_STORAGE, payload: parsed });
      } catch {
        // Ignore malformed storage writes
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const addTodo = useCallback((todo) => {
    dispatch({ type: ACTIONS.ADD_TODO, payload: todo });
  }, []);

  const updateTodo = useCallback((id, updates) => {
    dispatch({ type: ACTIONS.UPDATE_TODO, payload: { id, updates } });
  }, []);

  const deleteTodo = useCallback((id) => {
    dispatch({ type: ACTIONS.DELETE_TODO, payload: { id } });
  }, []);

  const toggleComplete = useCallback((id) => {
    dispatch({ type: ACTIONS.TOGGLE_TODO, payload: { id } });
  }, []);

  const clearCompleted = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_COMPLETED });
  }, []);

  const undo = useCallback(() => {
    dispatch({ type: ACTIONS.UNDO });
  }, []);

  // Memoize context value so consumers only re-render when state actually changes
  const value = useMemo(
    () => ({
      todos: state.todos,
      canUndo: state.past.length > 0,
      addTodo,
      updateTodo,
      deleteTodo,
      toggleComplete,
      clearCompleted,
      undo,
    }),
    [
      state.todos,
      state.past.length,
      addTodo,
      updateTodo,
      deleteTodo,
      toggleComplete,
      clearCompleted,
      undo,
    ]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

