import { createContext, useReducer } from 'react';
import { todoReducer, initialState } from '@store';

const TodoContext = createContext();

function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  return <TodoContext value={{ state, dispatch }}>{children}</TodoContext>;
}

export { TodoContext };
export default TodoProvider;
