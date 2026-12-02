import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACTIONS,
  MAX_UNDO_HISTORY,
  createInitialState,
  todoReducer,
} from '../contexts/todoReducer.js';
import {
  filterTodos,
  getTodoStats,
  normalizeTodo,
} from '../utils/todoUtils.js';

test('normalizeTodo migrates legacy { id, todo, completed } schema', () => {
  const migrated = normalizeTodo({ id: 42, todo: 'Old task', completed: true });
  assert.equal(migrated.id, '42');
  assert.equal(migrated.title, 'Old task');
  assert.equal(migrated.completed, true);
  assert.equal(migrated.priority, 'medium');
});

test('todoReducer handles CRUD, clearCompleted, and bounded undo history', () => {
  let state = createInitialState([]);

  state = todoReducer(state, {
    type: ACTIONS.ADD_TODO,
    payload: { title: 'Learn useReducer', priority: 'high', dueDate: '2026-12-05' },
  });
  assert.equal(state.todos.length, 1);
  assert.equal(state.past.length, 1);

  const id = state.todos[0].id;

  state = todoReducer(state, {
    type: ACTIONS.UPDATE_TODO,
    payload: { id, updates: { title: 'Master useReducer & Context' } },
  });
  assert.equal(state.todos[0].title, 'Master useReducer & Context');

  state = todoReducer(state, { type: ACTIONS.TOGGLE_TODO, payload: { id } });
  assert.equal(state.todos[0].completed, true);

  // Undo toggle
  state = todoReducer(state, { type: ACTIONS.UNDO });
  assert.equal(state.todos[0].completed, false);

  // Re-toggle and clear completed
  state = todoReducer(state, { type: ACTIONS.TOGGLE_TODO, payload: { id } });
  state = todoReducer(state, { type: ACTIONS.CLEAR_COMPLETED });
  assert.equal(state.todos.length, 0);

  // Undo clear completed
  state = todoReducer(state, { type: ACTIONS.UNDO });
  assert.equal(state.todos.length, 1);
});

test('todoReducer caps undo history at MAX_UNDO_HISTORY', () => {
  let state = createInitialState([]);
  for (let i = 0; i < MAX_UNDO_HISTORY + 5; i += 1) {
    state = todoReducer(state, {
      type: ACTIONS.ADD_TODO,
      payload: { title: `Task ${i}` },
    });
  }
  assert.equal(state.past.length, MAX_UNDO_HISTORY);
});

test('filterTodos and getTodoStats compute derived state accurately', () => {
  const todos = [
    normalizeTodo({ id: '1', title: 'Write tests', priority: 'high', completed: false }),
    normalizeTodo({ id: '2', title: 'Review PR', priority: 'low', completed: true }),
  ];

  assert.equal(filterTodos(todos, { status: 'active' }).length, 1);
  assert.equal(filterTodos(todos, { status: 'completed' }).length, 1);
  assert.equal(filterTodos(todos, { priority: 'high' }).length, 1);
  assert.equal(filterTodos(todos, { search: 'review' }).length, 1);

  const stats = getTodoStats(todos);
  assert.deepEqual(stats, {
    total: 2,
    active: 1,
    completed: 1,
    completionRate: 50,
  });
});

