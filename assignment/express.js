const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTaskById,
  addTask,
  updateTask,
  deleteTask,
  validCategories
} = require('../data/tasks');

router.get('/', (req, res) => {
  let filteredTasks = getTasks();

  if (req.query.completed) {
    const completed = req.query.completed === 'true';
    filteredTasks = filteredTasks.filter(t => t.completed === completed);
  }

  if (req.query.limit) {
    const limit = parseInt(req.query.limit);
    if (isNaN(limit) || limit < 0) {
      return res.status(400).json({ error: 'Invalid limit value' });
    }
    filteredTasks = filteredTasks.slice(0, limit);
  }

  if (req.query.category) {
    if (!validCategories.includes(req.query.category)) {
      return res.status(422).json({ error: 'Invalid category. Must be School, Work, Personal, or Other' });
    }
    filteredTasks = filteredTasks.filter(t => t.category === req.query.category);
  }

  res.status(200).json({ data: filteredTasks });
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid task ID' });
  }
  const task = getTaskById(id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(200).json({ data: task });
});

router.post('/', (req, res) => {
  const { title, category = 'Other' } = req.body;
  try {
    const newTask = addTask(title, category);
    res.status(201).json({ data: newTask });
  } catch (error) {
    const status = error.message.includes('category') ? 422 : 400;
    res.status(status).json({ error: error.message });
  }
});

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid task ID' });
  }
  const { title, completed, category } = req.body;
  try {
    const updatedTask = updateTask(id, { title, completed, category });
    if (!updatedTask) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ data: updatedTask });
  } catch (error) {
    const status = error.message.includes('category') ? 422 : 400;
    res.status(status).json({ error: error.message });
  }
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid task ID' });
  }
  const success = deleteTask(id);
  if (!success) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(204).json(); // No content
});

module.exports = router;
