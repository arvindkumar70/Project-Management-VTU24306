import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000
});

// Task API calls
export const taskService = {
  getAllTasks: async () => {
    try {
      const response = await api.get('/tasks');
      return response.data.data || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getTaskById: async (id) => {
    try {
      const response = await api.get(`/tasks/${id}`);
      return response.data.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  createTask: async (title, description, status) => {
    try {
      const response = await api.post('/tasks', {
        title,
        description,
        status
      });
      return response.data.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  updateTask: async (id, status) => {
    try {
      const response = await api.put(`/tasks/${id}`, { status });
      return response.data.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  deleteTask: async (id) => {
    try {
      const response = await api.delete(`/tasks/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  filterTasksByStatus: async (status) => {
    try {
      const response = await api.get('/tasks/filter', {
        params: { status }
      });
      return response.data.data || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default api;
