const mongoose = require('mongoose');
const Task = require('../models/Task');

const createTask = async (req, res, next) => {
    try {
        const task = new Task({
            ...req.body,
            user: req.user.id
        });
        await task.save();
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

const getTasks = async (req, res, next) => {
    try {

        const {status, priority, search, page = 1, limit = 5} = req.query;

        const filter = {user: req.user.id};
        
        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        if (search) {
            filter.title = { $regex: search, $options: 'i' };
        }

        const pageNum = parseInt(page);
        const limitNum = parseInt(limit);

        const skip = (pageNum - 1) * limitNum;

        const [tasks, total] = await Promise.all([
            Task.find(filter).skip(skip).limit(limitNum),
            Task.countDocuments(filter)
        ]);
        res.json({ pageNum, limitNum, count: tasks.length, tasks, total });

    } catch (error) {
        next(error);
    }
};


const getTasksById = async (req, res, next) => {
    try {

        const {id} = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid task ID' });
        }

        const task = await Task.findOne({ _id: id, user: req.user.id });
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.json(task);
    } catch (error) {
        next(error);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true, runValidators: true });
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.json(task);
    } catch (error) {
       next(error);
    }
};

const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTask,
    getTasksById,
    updateTask,
    deleteTask,
    getTasks
};