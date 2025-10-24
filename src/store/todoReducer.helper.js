import { STORAGE_KEY } from '@constants/storage';

function getTodos({ initialState }) {
  const state = JSON.parse(localStorage.getItem(STORAGE_KEY));

  if (!state) return initialState;
  return state;
}

function addTodo({ state, text }) {
  const newState = {
    ...state,
    todos: [
      ...state.todos,
      { id: Date.now(), contents: text, completed: false },
    ],
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  return newState;
}

function updateTodo({ state, payload }) {
  const { id, ...changes } = payload;
  const newTodos = state.todos.map((todo) => {
    if (todo.id !== id) return todo;
    return { ...todo, ...changes };
  });
  const newState = { ...state, todos: newTodos };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  return newState;
}

function updateTodos({ state, payload }) {
  const { sourceId, destinationId } = payload;
  const sourceIndex = state.todos.findIndex((todo) => todo.id === sourceId);
  const destinationIndex = state.todos.findIndex(
    (todo) => todo.id === destinationId,
  );
  const newTodos = [...state.todos];
  const sourceTodo = newTodos.splice(sourceIndex, 1)[0];
  const newState = { ...state, todos: newTodos };

  newTodos.splice(destinationIndex, 0, sourceTodo);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  return newState;
}

function deleteTodo({ state, id }) {
  const newState = {
    ...state,
    todos: state.todos.filter((todo) => todo.id !== id),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  return newState;
}

export { getTodos, addTodo, updateTodo, updateTodos, deleteTodo };
