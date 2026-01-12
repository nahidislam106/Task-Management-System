import { Router } from 'express';
import { TaskController } from '../controllers/task.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { createTaskSchema, updateTaskSchema, moveTaskSchema, getTasksSchema } from '../validators/task.validator';

const router = Router();
const taskController = new TaskController();

// All task routes require authentication
router.use(authenticate);

router.post('/', validate(createTaskSchema), (req, res) => taskController.createTask(req, res));
router.get('/', validate(getTasksSchema), (req, res) => taskController.getTasks(req, res));
router.get('/:id', (req, res) => taskController.getTaskById(req, res));
router.patch('/:id', validate(updateTaskSchema), (req, res) => taskController.updateTask(req, res));
router.post('/:id/move', validate(moveTaskSchema), (req, res) => taskController.moveTask(req, res));
router.delete('/:id', (req, res) => taskController.deleteTask(req, res));

export default router;
