const express = require('express');
const router = express.Router();
const { createTask, getTasks, getTasksById, updateTask, deleteTask, stats } = require('../controllers/taskController');
const authMiddleware = require('../middleware/authmiddleware');

router.post('/', authMiddleware, createTask);
router.get('/', authMiddleware, getTasks);
router.get('/stats', authMiddleware, stats);
router.get('/:id', authMiddleware, getTasksById);
router.put('/:id', authMiddleware, updateTask);
router.delete('/:id', authMiddleware, deleteTask);



module.exports = router;