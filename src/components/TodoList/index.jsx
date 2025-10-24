import { useCallback, useState } from 'react';
import TodoFilter from '@components/TodoList/TodoFilter';
import Todos from '@components/TodoList/Todos';
import TodoAddForm from '@components/TodoList/TodoAddForm';
import TodoEditModal from '@components/TodoList/TodoEditModal';
import FILTER_NAMES from '@constants/filter';

function TodoList() {
  console.log('todoList');

  const [editingTodo, setEditingTodo] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [completedFilter, setCompletedFilter] = useState(FILTER_NAMES.ALL);

  const startTodoEditing = useCallback(
    ({ id, contents }) => setEditingTodo({ id, contents }),
    [],
  );
  const endTodoEditing = () => setEditingTodo(null);
  const changeSearchKeyword = useCallback(
    ({ keyword }) => setSearchKeyword(keyword),
    [],
  );
  const changeCompletedFilter = useCallback(
    ({ filterName }) => setCompletedFilter(filterName),
    [],
  );

  return (
    <section className="my-10 flex min-h-[500px] w-[800px] flex-col overflow-hidden rounded-xl bg-cyan-200 p-4">
      <TodoFilter
        onSearchKeywordChange={changeSearchKeyword}
        onCompletedFilterChange={changeCompletedFilter}
        completedFilter={completedFilter}
      />
      <Todos
        startTodoEditing={startTodoEditing}
        searchKeyword={searchKeyword}
        completedFilter={completedFilter}
      />
      <TodoAddForm />
      {editingTodo && (
        <TodoEditModal
          editingTodo={editingTodo}
          endTodoEditing={endTodoEditing}
        />
      )}
    </section>
  );
}

export default TodoList;
