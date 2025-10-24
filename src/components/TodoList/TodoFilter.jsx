import { memo, useRef } from 'react';
import clsx from 'clsx';
import { FILTERS } from '@constants/filter';

const THROTTLE_DELAY = 300;

const TodoFilter = memo(function TodoFilter({
  onSearchKeywordChange,
  onCompletedFilterChange,
  completedFilter,
}) {
  const timeoutIdRef = useRef(null);

  const handleTextChange = (e) => {
    const timeoutId = setTimeout(() => {
      onSearchKeywordChange({ keyword: e.target.value });
      timeoutIdRef.current.null;
    }, THROTTLE_DELAY);

    if (timeoutIdRef.current !== null) clearTimeout(timeoutIdRef.current);
    timeoutIdRef.current = timeoutId;
  };

  return (
    <div>
      <input
        className="input-text w-full"
        placeholder="🔎 Search..."
        onChange={handleTextChange}
      />
      <div className="mt-3">
        {FILTERS.map((filter) => (
          <button
            key={filter.name}
            className={clsx(
              'button filter-btn',
              filter.bgColor,
              completedFilter === filter.name && 'filter-btn-active',
            )}
            onClick={() => onCompletedFilterChange({ filterName: filter.name })}
          >
            {filter.name}
          </button>
        ))}
      </div>
    </div>
  );
});

export default TodoFilter;
