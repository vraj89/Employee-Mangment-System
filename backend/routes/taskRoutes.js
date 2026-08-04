const express = require('express');
const router = express.Router();

const { authenticate, isAdmin } = require('../middelware/authMiddleware');
const { getAllTasks, getTask, createTask, updateTask, deleteTask } = require('../controllers/taskcontroller');

router.route('/')
  .get(authenticate, getAllTasks)
  .post(authenticate, isAdmin, createTask);

router.route('/:id')
  .get(authenticate, getTask)
  .put(authenticate, updateTask)
  .delete(authenticate, isAdmin, deleteTask);

module.exports = router;
