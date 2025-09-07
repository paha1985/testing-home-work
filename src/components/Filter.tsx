// src/components/Filter/Filter.tsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter, filterSelector } from '../store/taskSlice';

const Filter: React.FC = () => {
  const dispatch = useDispatch();
  const currentFilter = useSelector(filterSelector);

  const handleFilterChange = (filter: 'all' | 'active' | 'completed') => {
    dispatch(setFilter(filter));
  };

 return (
  <div data-testid="filter-component" className="filter-buttons">
    <button
      data-testid="filter-all"
      className={currentFilter === 'all' ? 'active' : ''}
      onClick={() => handleFilterChange('all')}
    >
      All
    </button>
    <button
      data-testid="filter-active"
      className={currentFilter === 'active' ? 'active' : ''}
      onClick={() => handleFilterChange('active')}
    >
      Active
    </button>
    <button
      data-testid="filter-completed"
      className={currentFilter === 'completed' ? 'active' : ''}
      onClick={() => handleFilterChange('completed')}
    >
      Completed
    </button>
  </div>
)};

export default Filter;