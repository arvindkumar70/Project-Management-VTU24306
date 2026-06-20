const pool = require('../config/database');

class Task {
  static async getAllTasks() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(
        'SELECT * FROM tasks ORDER BY created_at DESC'
      );
      return rows;
    } catch (error) {
      throw error;
    } finally {
      connection.release();
    }
  }

  static async getTaskById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(
        'SELECT * FROM tasks WHERE id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      throw error;
    } finally {
      connection.release();
    }
  }

  static async createTask(title, description, status) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'INSERT INTO tasks (title, description, status, created_at) VALUES (?, ?, ?, NOW())',
        [title, description, status]
      );
      return result;
    } catch (error) {
      throw error;
    } finally {
      connection.release();
    }
  }

  static async updateTaskStatus(id, status) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'UPDATE tasks SET status = ? WHERE id = ?',
        [status, id]
      );
      return result;
    } catch (error) {
      throw error;
    } finally {
      connection.release();
    }
  }

  static async deleteTask(id) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'DELETE FROM tasks WHERE id = ?',
        [id]
      );
      return result;
    } catch (error) {
      throw error;
    } finally {
      connection.release();
    }
  }

  static async getTasksByStatus(status) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(
        'SELECT * FROM tasks WHERE status = ? ORDER BY created_at DESC',
        [status]
      );
      return rows;
    } catch (error) {
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = Task;
