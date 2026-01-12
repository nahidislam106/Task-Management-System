import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/rbac.middleware';
import { Role } from '@prisma/client';

const router = Router();
const userController = new UserController();

// All user routes require authentication
router.use(authenticate);

router.get('/', authorize(Role.ADMIN, Role.MANAGER), (req, res) => userController.getUsers(req, res));
router.get('/:id', (req, res) => userController.getUserById(req, res));

export default router;
