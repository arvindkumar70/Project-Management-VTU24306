import React from 'react';
import '../styles/TaskCard.css';

const STATUS_CONFIG = {
  Completed: { className: 'status-completed', icon: '✓' },
  'In Progress': { className: 'status-progress', icon: '◐' },
  Pending: { className: 'status-pending', icon: '○' },
};

const TaskCard = ({ task, onComplete, onDelete, style }) => {
  const config = STATUS_CONFIG[task.status] || { className: 'status-default', icon: '•' };

  return (
    <article
      className={`task-card ${config.className}`}
      style={style}
    >
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`status-badge ${config.className}`}>
          <span className="status-icon">{config.icon}</span>
          {task.status}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-footer">
        <time className="task-date" dateTime={task.created_at}>
          {new Date(task.created_at).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </time>
      </div>

      <div className="task-actions">
        {task.status !== 'Completed' && (
          <button
            className="btn btn-complete"
            onClick={() => onComplete(task.id)}
          >
            ✓ Complete
          </button>
        )}
        <button className="btn btn-delete" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
