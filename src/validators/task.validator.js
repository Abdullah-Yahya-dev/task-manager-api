const joi = require('joi');

const createTaskSchema = joi.object({
 title: joi.string()
        .required().min(2).max(100)
        .messages({
            'string.empty': 'Title is required',
            'any.required': 'Title is required'
        }),

    description: joi.string()
        .allow('')
        .optional(),

    status: joi.string()
        .valid('pending', 'in progress', 'completed')
        .default('pending'),

    priority: joi.string()
        .valid('low', 'medium', 'high')
        .default('medium'),

    dueDate: joi.date()
        .greater('now'),

});

const updateTaskSchema = joi.object({
    title: joi.string().optional().min(2).max(100),
    description: joi.string().optional(),
    status: joi.string().valid('pending', 'in progress', 'completed').optional(),
    priority: joi.string().valid('low', 'medium', 'high').optional(),
    dueDate: joi.date().greater('now').optional(),
});

module.exports = {
    createTaskSchema,
    updateTaskSchema
};

