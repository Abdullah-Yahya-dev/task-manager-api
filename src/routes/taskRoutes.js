const express = require('express');
const router = express.Router();
const { createTask, getTasks, getTasksById, updateTask, deleteTask, stats, deleteAllTasks } = require('../controllers/taskController');
const authMiddleware = require('../middleware/authmiddleware');
const validate  = require('../middleware/validate');
const { createTaskSchema, updateTaskSchema } = require('../validators/task.validator');
const authorize = require('../middleware/authorize');

router.post('/', authMiddleware, validate(createTaskSchema), createTask);
router.get('/', authMiddleware, getTasks);
router.get('/stats', authMiddleware, stats);
router.get('/:id', authMiddleware, getTasksById);
router.put('/:id', authMiddleware, validate(updateTaskSchema), updateTask);
router.delete('/:id', authMiddleware, deleteTask);
router.delete('/admin/all', authMiddleware, authorize('admin'), deleteAllTasks);


module.exports = router;    