import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import TaskCard from '../components/TaskCard';
import FilterBar from '../components/FilterBar';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { taskService } from '../services/taskService';
import '../styles/Dashboard.css';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const fetchTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteTask = async (id) => {
    try {
      await taskService.updateTask(id, 'Completed');
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, status: 'Completed' } : task
        )
      );
    } catch (err) {
      setError('Failed to complete task');
      console.error(err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    } catch (err) {
      setError('Failed to delete task');
      console.error(err);
    }
  };

  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'Pending').length,
    inProgress: tasks.filter((t) => t.status === 'In Progress').length,
    completed: tasks.filter((t) => t.status === 'Completed').length,
  }), [tasks]);

  const completionRate = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (selectedStatus !== 'All') {
      result = result.filter((task) => task.status === selectedStatus);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    return result;
  }, [tasks, selectedStatus, searchQuery]);

  const statCards = [
    { key: 'All', label: 'Total Tasks', value: stats.total, icon: '📋', color: 'blue' },
    { key: 'Pending', label: 'Pending', value: stats.pending, icon: '⏳', color: 'red' },
    { key: 'In Progress', label: 'In Progress', value: stats.inProgress, icon: '🔄', color: 'orange' },
    { key: 'Completed', label: 'Completed', value: stats.completed, icon: '✅', color: 'green' },
  ];

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="dashboard">
      <section className="dashboard-hero">
        <div className="hero-content">
          <p className="hero-greeting">{getGreeting()} 👋</p>
          <h1>Task Management</h1>
          <p className="hero-subtitle">{today} · Stay organized and on track</p>
        </div>
        <div className="hero-actions">
          <Link to="/add-task" className="btn btn-primary hero-cta">
            + New Task
          </Link>
          <button
            className="btn btn-ghost refresh-btn"
            onClick={fetchTasks}
            disabled={loading}
            title="Refresh tasks"
          >
            ↻ Refresh
          </button>
        </div>
      </section>

      <section className="progress-section">
        <div className="progress-header">
          <span className="progress-label">Overall Progress</span>
          <span className="progress-value">{completionRate}% complete</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <div className="progress-meta">
          <span>{stats.completed} of {stats.total} tasks done</span>
          {stats.pending > 0 && (
            <span className="progress-hint">{stats.pending} pending</span>
          )}
        </div>
      </section>

      <div className="dashboard-stats">
        {statCards.map((card) => (
          <button
            key={card.key}
            className={`stat-card stat-${card.color} ${selectedStatus === card.key ? 'active' : ''}`}
            onClick={() => setSelectedStatus(card.key)}
            type="button"
          >
            <div className="stat-icon">{card.icon}</div>
            <div className="stat-info">
              <span className="stat-label">{card.label}</span>
              <span className="stat-number">{card.value}</span>
            </div>
          </button>
        ))}
      </div>

      <section className="tasks-section">
        <div className="tasks-toolbar">
          <div className="tasks-heading">
            <h2>Your Tasks</h2>
            {!loading && (
              <span className="tasks-count">
                {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
              </span>
            )}
          </div>
          <FilterBar
            selectedStatus={selectedStatus}
            onFilterChange={setSelectedStatus}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isDarkMode={isDarkMode}
            onDarkModeToggle={() => setIsDarkMode(!isDarkMode)}
            stats={stats}
          />
        </div>

        {error && (
          <div className="error-banner">
            <span>{error}</span>
            <button onClick={() => setError('')} className="error-dismiss">×</button>
          </div>
        )}

        {loading ? (
          <LoadingSpinner />
        ) : filteredTasks.length === 0 ? (
          <EmptyState
            hasTasks={tasks.length > 0}
            filter={selectedStatus}
            searchQuery={searchQuery}
          />
        ) : (
          <div className="tasks-grid">
            {filteredTasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={handleCompleteTask}
                onDelete={handleDeleteTask}
                style={{ animationDelay: `${index * 0.05}s` }}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
