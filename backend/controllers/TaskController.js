const Task = require('../models/Task');

class TaskController {
  static async getAllTasks(req, res) {
    try {
      const tasks = await Task.getAllTasks();
      res.status(200).json({
        success: true,
        data: tasks,
        count: tasks.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch tasks',
        message: error.message
      });
    }
  }

  static async getTaskById(req, res) {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid task ID'
        });
      }

      const task = await Task.getTaskById(id);
      
      if (!task) {
        return res.status(404).json({
          success: false,
          error: 'Task not found'
        });
      }

      res.status(200).json({
        success: true,
        data: task
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch task',
        message: error.message
      });
    }
  }

  static async createTask(req, res) {
    try {
      const { title, description, status } = req.body;

      // Validation
      if (!title || title.trim() === '') {
        return res.status(400).json({
          success: false,
          error: 'Title is required'
        });
      }

      if (!description || description.trim().length < 20) {
        return res.status(400).json({
          success: false,
          error: 'Description must be at least 20 characters'
        });
      }

      const validStatuses = ['Pending', 'In Progress', 'Completed'];
      if (!status || !validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid status. Must be Pending, In Progress, or Completed'
        });
      }

      const result = await Task.createTask(title, description, status);

      res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: {
          id: result.insertId,
          title,
          description,
          status
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to create task',
        message: error.message
      });
    }
  }

  static async updateTask(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid task ID'
        });
      }

      // Check if task exists
      const task = await Task.getTaskById(id);
      if (!task) {
        return res.status(404).json({
          success: false,
          error: 'Task not found'
        });
      }

      // Validate status
      const validStatuses = ['Pending', 'In Progress', 'Completed'];
      if (!status || !validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid status. Must be Pending, In Progress, or Completed'
        });
      }

      await Task.updateTaskStatus(id, status);

      res.status(200).json({
        success: true,
        message: 'Task updated successfully',
        data: {
          id,
          status
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to update task',
        message: error.message
      });
    }
  }

  static async deleteTask(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid task ID'
        });
      }

      // Check if task exists
      const task = await Task.getTaskById(id);
      if (!task) {
        return res.status(404).json({
          success: false,
          error: 'Task not found'
        });
      }

      await Task.deleteTask(id);

      res.status(200).json({
        success: true,
        message: 'Task deleted successfully',
        data: {
          id
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to delete task',
        message: error.message
      });
    }
  }

  static async filterTasksByStatus(req, res) {
    try {
      const { status } = req.query;

      if (!status) {
        return res.status(400).json({
          success: false,
          error: 'Status query parameter is required'
        });
      }

      const validStatuses = ['Pending', 'In Progress', 'Completed'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid status'
        });
      }

      const tasks = await Task.getTasksByStatus(status);

      res.status(200).json({
        success: true,
        data: tasks,
        count: tasks.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch tasks',
        message: error.message
      });
    }
  }
}

module.exports = TaskController;
