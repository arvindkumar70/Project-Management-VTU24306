const express = require('express');
const TaskController = require('../controllers/TaskController');

const router = express.Router();

// GET all tasks
router.get('/', TaskController.getAllTasks);

// GET tasks by status
router.get('/filter', TaskController.filterTasksByStatus);

// GET task by ID
router.get('/:id', TaskController.getTaskById);

// POST create new task
router.post('/', TaskController.createTask);

// PUT update task status
router.put('/:id', TaskController.updateTask);

// DELETE task
router.delete('/:id', TaskController.deleteTask);

module.exports = router;
