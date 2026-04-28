import { Task } from '../models/index.js';
import { AppError } from '../utils/AppError.js';

const serializeTask = (task) => ({
  id: task.id,
  title: task.title,
  description: task.description,
  status: task.status,
  dueDate: task.dueDate,
  createdAt: task.createdAt,
  updatedAt: task.updatedAt
});

export const listTasks = async (req, res) => {
  const tasks = await Task.findAll({
    where: { userId: req.user.id },
    order: [
      ['status', 'DESC'],
      ['createdAt', 'DESC']
    ]
  });

  res.json({ tasks: tasks.map(serializeTask) });
};

export const createTask = async (req, res) => {
  const task = await Task.create({
    ...req.body,
    description: req.body.description || null,
    userId: req.user.id
  });

  res.status(201).json({ task: serializeTask(task) });
};

export const updateTask = async (req, res) => {
  const task = await Task.findOne({
    where: { id: req.params.id, userId: req.user.id }
  });

  if (!task) {
    throw new AppError('Task not found', 404);
  }

  const updates = { ...req.body };

  if (Object.hasOwn(updates, 'description') && updates.description === '') {
    updates.description = null;
  }

  await task.update(updates);

  res.json({ task: serializeTask(task) });
};

export const deleteTask = async (req, res) => {
  const deletedCount = await Task.destroy({
    where: { id: req.params.id, userId: req.user.id }
  });

  if (!deletedCount) {
    throw new AppError('Task not found', 404);
  }

  res.status(204).send();
};
