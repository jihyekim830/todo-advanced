import { memo, useRef } from 'react';
import useTodo from '@hooks/useTodo';
import { addTodo } from '@store';

const TodoAddForm = memo(function TodoAddForm() {
  const { dispatch } = useTodo();
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addTodo({ text: inputRef.current.value }));
    inputRef.current.value = '';
  };

  return (
    <form className="mt-8 flex w-full" onSubmit={handleSubmit}>
      <input className="input-text mr-2.5 grow-[1]" ref={inputRef} />
      <button type="submit" className="button bg-cyan-700 px-4 text-white">
        Add
      </button>
    </form>
  );
});

export default TodoAddForm;
