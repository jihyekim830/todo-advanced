import { memo, useCallback, useEffect, useState } from 'react';
import useTodo from '@hooks/useTodo';
import { reorderTodos } from '@store';
import getFilteredTodos from '@utils/getFilteredTodos';
import Todo from '@components/TodoList/Todo';
import { refetch } from '@store/todoActions';

const Todos = memo(function Todos({
  startTodoEditing,
  searchKeyword,
  completedFilter,
}) {
  const {
    state: { todos },
    dispatch,
  } = useTodo();
  const [draggedTodoId, setDraggedTodoId] = useState(null);
  const [dropTargetTodoId, setDropTargetTodoId] = useState(null);
  const filteredTodos = getFilteredTodos({
    todos,
    searchKeyword,
    completedFilter,
  });

  const handleDragStart = useCallback(({ id }) => setDraggedTodoId(id), []);
  const handleDragOver = useCallback(({ id }) => setDropTargetTodoId(id), []);
  const handleDrop = () => {
    dispatch(
      reorderTodos({
        sourceId: draggedTodoId,
        destinationId: dropTargetTodoId,
      }),
    );
    setDraggedTodoId(null);
    setDropTargetTodoId(null);
  };

  useEffect(() => {
    dispatch(refetch());
  }, [dispatch]);

  if (filteredTodos.length === 0)
    return (
      <p className="flex-center grow text-2xl whitespace-pre-wrap">
        {'🍂 할 일이 없어요!'}
      </p>
    );

  return (
    <>
      <ul
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="mt-10 flex grow flex-col gap-2"
      >
        {filteredTodos.map((todo) => (
          <Todo
            key={todo.id}
            todo={todo}
            onEdit={startTodoEditing}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            draggedTodoId={draggedTodoId}
            dropTargetTodoId={dropTargetTodoId}
          />
        ))}
      </ul>
    </>
  );
});

export default Todos;
