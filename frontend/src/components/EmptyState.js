import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/EmptyState.css';

const EmptyState = ({ hasTasks = false, filter = 'All', searchQuery = '' }) => {
  let title = 'No tasks yet';
  let message = 'Create your first task to start organizing your work.';
  let icon = '📝';

  if (hasTasks && searchQuery) {
    title = 'No matching tasks';
    message = `Nothing found for "${searchQuery}". Try a different search term.`;
    icon = '🔍';
  } else if (hasTasks && filter !== 'All') {
    title = `No ${filter.toLowerCase()} tasks`;
    message = `You don't have any tasks with "${filter}" status right now.`;
    icon = '📭';
  }

  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{message}</p>
      {!hasTasks && (
        <Link to="/add-task" className="btn btn-primary empty-cta">
          + Create Your First Task
        </Link>
      )}
      {hasTasks && (searchQuery || filter !== 'All') && (
        <p className="empty-hint">Try adjusting your filters or search query.</p>
      )}
    </div>
  );
};

export default EmptyState;
