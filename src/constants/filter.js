const FILTER_NAMES = {
  CHECKED: 'checked',
  UNCHECKED: 'unchecked',
  ALL: 'all',
};

const FILTERS = [
  { name: FILTER_NAMES.CHECKED, bgColor: 'bg-blue-400' },
  { name: FILTER_NAMES.UNCHECKED, bgColor: 'bg-stone-400' },
  { name: FILTER_NAMES.ALL, bgColor: 'bg-red-400' },
];

export { FILTERS };
export default FILTER_NAMES;
