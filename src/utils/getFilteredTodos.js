import FILTER_NAMES from '@constants/filter';

function getFilteredTodos({ todos, searchKeyword, completedFilter }) {
  return todos.filter((todo) => {
    const includesKeyword = includesSearchKeyword({
      contents: todo.contents,
      searchKeyword,
    });
    const matchesFilter = matchesCompletedFilter({
      completed: todo.completed,
      filter: completedFilter,
    });

    return includesKeyword && matchesFilter;
  });
}

function includesSearchKeyword({ contents, searchKeyword }) {
  const c = contents.replace(/\s/g, '').toLowerCase();
  const k = searchKeyword.toLowerCase();

  return c.includes(k);
}

function matchesCompletedFilter({ completed, filter }) {
  switch (filter) {
    case FILTER_NAMES.ALL:
      return true;
    case FILTER_NAMES.CHECKED:
      return completed;
    case FILTER_NAMES.UNCHECKED:
      return !completed;
    default:
      return true;
  }
}

export default getFilteredTodos;
