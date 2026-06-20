import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import { taskService } from '../services/taskService';
import '../styles/AddTask.css';

const AddTask = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await taskService.createTask(
        formData.title,
        formData.description,
        formData.status
      );
      setSuccess('Task created successfully! Redirecting to dashboard...');
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (err) {
      setError(err.error || 'Failed to create task. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-task-page">
      <div className="add-task-container">
        <h1>✨ Create New Task</h1>

        {error && <div className="error-message-banner">{error}</div>}
        {success && <div className="success-message-banner">{success}</div>}

        <TaskForm onSubmit={handleSubmit} loading={loading} />

        <button
          className="btn btn-secondary"
          onClick={() => navigate('/')}
          style={{ marginTop: '20px' }}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default AddTask;
