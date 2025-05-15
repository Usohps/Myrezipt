import React, { useState} from 'react';
import searchIcon from '@/assets/svgs/search.svg';
import arrowDropdownIcon from '@/assets/svgs/arrow_drop_down.svg';
import DateFilterDropdown from './dropdowns/DateFilterDropdown';
import SortButton from '@/components/main/testCenter/SortButton';
// This is a searchbar that filters through a list or array of items
// You may create and import context values if needed
// import { AppContext } from '@/context/AppContext';
import useOnClickOutside from '@/hooks/useOnClickOutside'; // You need a custom hook like this

const Toolbar = ({
  searchPlaceholder = 'Search',
  sortButton = false,
  showSearch = true,
  query = '',
  onSearch = () => {},
  dateFilter = '',
  setDateFilter = () => {}
}) => {
  const [showDateFilter, setShowDateFilter] = useState(false);

  const dateFilterObj = {
    all: 'All',
    today: 'Today',
    yesterday: 'Yesterday',
    last_week: 'Last Week',
    last_month: 'Last Month',
    last_year: 'Last Year',
  };

  const dropdownRef = useOnClickOutside(() => setShowDateFilter(false));

  const handleFilter = (value) => {
    setDateFilter(value);
    setShowDateFilter(false);
  };

  return (
    <div className="flex flex-1 items-center gap-2 max-[450px]:flex-wrap sm:justify-end">
      {showSearch && (
        <div className="relative flex-1">
          <input
            type="text"
            placeholder={searchPlaceholder}
            className="w-full min-w-48 rounded-md border-[0.3px] border-GreyGoose py-1.5 pr-2 indent-11 text-xs outline-ResolutionBlue placeholder:text-xs placeholder:font-semibold placeholder:text-Aluminium sm:min-w-60 md:text-sm"
            value={query}
            onChange={onSearch}
          />
          <img
            src={searchIcon}
            alt="search icon"
            className="absolute left-2 top-1/2 -translate-y-1/2"
          />
        </div>
      )}

      {dateFilter && (
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowDateFilter((prev) => !prev)}
            className="flex min-w-[75px] items-center justify-between gap-2 rounded-md border-[0.3px] border-Black-50 p-2"
          >
            <span className="text-xs font-semibold capitalize text-Black-50">
              {dateFilterObj[dateFilter]}
            </span>
            <img
              src={arrowDropdownIcon}
              alt="arrow drop-down"
              className={`transition-transform duration-300 ${
                showDateFilter ? 'rotate-180' : 'rotate-0'
              }`}
            />
          </button>

          {showDateFilter && (
            <DateFilterDropdown
              dateFilter={dateFilter}
              onFilter={handleFilter}
            />
          )}
        </div>
      )}

      {sortButton && <SortButton />}
    </div>
  );
};

export default Toolbar;
