import React from 'react';
import '../styles/FilterBar.css';

const FilterBar = ({
  selectedStatus,
  onFilterChange,
  searchQuery,
  onSearchChange,
  isDarkMode,
  onDarkModeToggle,
  stats,
}) => {
  const statuses = ['All', 'Pending', 'In Progress', 'Completed'];

  const getCount = (status) => {
    if (!stats) return null;
    if (status === 'All') return stats.total;
    if (status === 'Pending') return stats.pending;
    if (status === 'In Progress') return stats.inProgress;
    if (status === 'Completed') return stats.completed;
    return 0;
  };

  return (
    <div className="filter-bar">
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button
            className="search-clear"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      <div className="filter-buttons">
        {statuses.map((status) => {
          const count = getCount(status);
          return (
            <button
              key={status}
              className={`filter-btn filter-${status.toLowerCase().replace(/ /g, '-')} ${selectedStatus === status ? 'active' : ''}`}
              onClick={() => onFilterChange(status)}
            >
              {status}
              {count !== null && <span className="filter-count">{count}</span>}
            </button>
          );
        })}
      </div>

      <button
        className="dark-mode-toggle"
        onClick={onDarkModeToggle}
        title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        aria-label="Toggle dark mode"
      >
        {isDarkMode ? '☀️' : '🌙'}
      </button>
    </div>
  );
};

export default FilterBar;
