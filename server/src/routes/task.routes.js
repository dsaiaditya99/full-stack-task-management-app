import { Router } from 'express';
import {
  createTask,
  deleteTask,
  listTasks,
  updateTask
} from '../controllers/task.controller.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createTaskSchema, updateTaskSchema } from '../validators/task.validators.js';

const router = Router();

router.use(requireAuth);
router.get('/', asyncHandler(listTasks));
router.post('/', validate(createTaskSchema), asyncHandler(createTask));
router.patch('/:id', validate(updateTaskSchema), asyncHandler(updateTask));
router.delete('/:id', asyncHandler(deleteTask));

export default router;
