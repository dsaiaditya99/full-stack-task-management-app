import Joi from 'joi';

export const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(140).required(),
  description: Joi.string().trim().max(2000).allow('', null),
  dueDate: Joi.date().iso().allow(null)
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(140),
  description: Joi.string().trim().max(2000).allow('', null),
  status: Joi.string().valid('pending', 'completed'),
  dueDate: Joi.date().iso().allow(null)
}).min(1);
