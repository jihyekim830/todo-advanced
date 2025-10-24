import {
  getTodos,
  addTodo,
  updateTodo,
  updateTodos,
  deleteTodo,
} from '@store/todoReducer.helper';

const ACTION_TYPES = {
  ADD_TODO: 'todo/ADD_TODO',
  GET_TODOS: 'todo/GET_TODOS',
  UPDATE_TODO: 'todo/UPDATE_TODO',
  UPDATE_TODOS: 'todo/UPDATE_TODOS',
  DELETE_TODO: 'todo/DELETE_TODO',
};

const initialState = {
  todos: [],
};

function todoReducer(state = initialState, action) {
  switch (action.type) {
    case 'todo/ADD_TODO':
      return addTodo({ state, text: action.payload.text });
    case 'todo/GET_TODOS':
      return getTodos({ initialState });
    case 'todo/UPDATE_TODO':
      return updateTodo({ state, payload: action.payload });
    case 'todo/UPDATE_TODOS':
      return updateTodos({ state, payload: action.payload });
    case 'todo/DELETE_TODO':
      return deleteTodo({ state, id: action.payload.id });
    default:
      return state;
  }
}

export { initialState, ACTION_TYPES };
export default todoReducer;
