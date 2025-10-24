import { memo } from 'react';
import clsx from 'clsx';
import useTodo from '@hooks/useTodo';
import { deleteTodo, updateTodoCompleted } from '@store';

const Todo = memo(function Todo({
  todo,
  onEdit,
  onDragStart,
  onDragOver,
  draggedTodoId,
  dropTargetTodoId,
}) {
  const { dispatch } = useTodo();
  const handleCompletedToggle = () =>
    dispatch(updateTodoCompleted({ id: todo.id, completed: !todo.completed }));
  const handleDelete = () => dispatch(deleteTodo({ id: todo.id }));

  return (
    <li
      draggable={true}
      onDragOver={() => onDragOver({ id: todo.id })}
      className={clsx(
        'hover:bg-cyan-150 flex items-center justify-between rounded-md bg-cyan-50 px-4 py-2 transition-transform hover:bg-cyan-400',
        draggedTodoId === todo.id && 'scale-95',
        dropTargetTodoId === todo.id && 'translate-y-2 scale-[102%] bg-red-200',
      )}
    >
      <label className="flex w-[80%] items-center gap-4">
        <input
          type="checkbox"
          className="scale-150"
          checked={todo.completed}
          onChange={handleCompletedToggle}
        />
        <p className={clsx('text-xl', todo.completed && 'list-item-checked')}>
          {todo.contents}
        </p>
      </label>
      <div className="flex items-center">
        <button
          className="button list-item-btn mr-5 text-xl"
          onMouseDown={(e) => onDragStart({ e, id: todo.id })}
        >
          =
        </button>
        <button
          className="button list-item-btn bg-cyan-300"
          onClick={() => onEdit({ id: todo.id, contents: todo.contents })}
        >
          &#x270F;
        </button>
        <button
          className="button list-item-btn bg-red-300"
          onClick={handleDelete}
        >
          &#x274C;
        </button>
      </div>
    </li>
  );
});

export default Todo;
