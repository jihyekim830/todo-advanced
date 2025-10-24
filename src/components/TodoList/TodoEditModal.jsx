import { useEffect, useRef } from 'react';
import useTodo from '@hooks/useTodo';
import { updateTodoContents } from '@store';
import ModalWrapper from '@components/ModalWrapper';

function TodoEditModal({ editingTodo, endTodoEditing }) {
  const { dispatch } = useTodo();
  const textareaRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      updateTodoContents({
        id: editingTodo.id,
        contents: e.target.contents.value,
      }),
    );
    endTodoEditing();
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    const textLength = textarea.defaultValue.length;

    textarea.focus();
    textarea.setSelectionRange(textLength, textLength);
  }, []);

  return (
    <ModalWrapper onClose={endTodoEditing}>
      <form
        className="absolute top-1/2 left-1/2 flex -translate-1/2 flex-col gap-3 rounded-md bg-cyan-50 p-5"
        onSubmit={handleSubmit}
      >
        <button type="button" className="self-end" onClick={endTodoEditing}>
          &#x274C;
        </button>
        <p className="text-xl font-bold">Edit Todo</p>
        <textarea
          name="contents"
          cols={55}
          rows={8}
          className="resize-none rounded-md border border-cyan-300 bg-cyan-200 px-4 py-2"
          defaultValue={editingTodo.contents}
          ref={textareaRef}
        ></textarea>
        <button
          type="submit"
          className="rounded-md bg-cyan-600 py-1 text-lg text-cyan-50"
        >
          Save
        </button>
      </form>
    </ModalWrapper>
  );
}

export default TodoEditModal;
