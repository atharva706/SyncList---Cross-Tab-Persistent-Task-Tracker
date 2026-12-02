import { normalizeTodo } from '../utils/todoUtils.js';

export const MAX_UNDO_HISTORY = 20;

export const ACTIONS = {
  ADD_TODO: 'ADD_TODO',
  UPDATE_TODO: 'UPDATE_TODO',
  DELETE_TODO: 'DELETE_TODO',
  TOGGLE_TODO: 'TOGGLE_TODO',
  CLEAR_COMPLETED: 'CLEAR_COMPLETED',
  UNDO: 'UNDO',
  SYNC_STORAGE: 'SYNC_STORAGE',
};

export function createInitialState(rawTodos = []) {
  const todos = Array.isArray(rawTodos)
    ? rawTodos.map(normalizeTodo).filter(Boolean)
    : [];

  return { todos, past: [] };
}

function commit(state, nextTodos) {
  return {
    todos: nextTodos,
    past: [...state.past, state.todos].slice(-MAX_UNDO_HISTORY),
  };
}

export function todoReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_TODO: {
      const next = normalizeTodo({
        ...action.payload,
        id: action.payload?.id || crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
      });
      if (!next) return state;
      return commit(state, [next, ...state.todos]);
    }

    case ACTIONS.UPDATE_TODO: {
      const { id, updates } = action.payload;
      let changed = false;
      const nextTodos = state.todos.map((todo) => {
        if (todo.id !== id) return todo;
        const updated = normalizeTodo({ ...todo, ...updates, id: todo.id });
        if (!updated) return todo;
        changed = true;
        return updated;
      });
      return changed ? commit(state, nextTodos) : state;
    }

    case ACTIONS.DELETE_TODO: {
      const nextTodos = state.todos.filter((todo) => todo.id !== action.payload.id);
      if (nextTodos.length === state.todos.length) return state;
      return commit(state, nextTodos);
    }

    case ACTIONS.TOGGLE_TODO: {
      let changed = false;
      const nextTodos = state.todos.map((todo) => {
        if (todo.id !== action.payload.id) return todo;
        changed = true;
        return { ...todo, completed: !todo.completed };
      });
      return changed ? commit(state, nextTodos) : state;
    }

    case ACTIONS.CLEAR_COMPLETED: {
      const nextTodos = state.todos.filter((todo) => !todo.completed);
      if (nextTodos.length === state.todos.length) return state;
      return commit(state, nextTodos);
    }

    case ACTIONS.UNDO: {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        todos: previous,
        past: state.past.slice(0, -1),
      };
    }

    case ACTIONS.SYNC_STORAGE: {
      const todos = Array.isArray(action.payload)
        ? action.payload.map(normalizeTodo).filter(Boolean)
        : [];
      return { ...state, todos };
    }

    default:
      return state;
  }
}
