import { ACTION_TYPES } from '@store';

const addTodo = ({ text }) => ({
  type: ACTION_TYPES.ADD_TODO,
  payload: { text },
});

const refetch = () => ({ type: ACTION_TYPES.GET_TODOS });

const updateTodoContents = ({ id, contents }) => ({
  type: ACTION_TYPES.UPDATE_TODO,
  payload: { id, contents },
});

const updateTodoCompleted = ({ id, completed }) => ({
  type: ACTION_TYPES.UPDATE_TODO,
  payload: { id, completed },
});

const reorderTodos = ({ sourceId, destinationId }) => ({
  type: ACTION_TYPES.UPDATE_TODOS,
  payload: { sourceId, destinationId },
});

const deleteTodo = ({ id }) => ({
  type: ACTION_TYPES.DELETE_TODO,
  payload: { id },
});

export {
  addTodo,
  refetch,
  updateTodoContents,
  updateTodoCompleted,
  reorderTodos,
  deleteTodo,
};
