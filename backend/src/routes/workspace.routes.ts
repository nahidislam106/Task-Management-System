import { Router } from 'express';
import { WorkspaceController } from '../controllers/workspace.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const workspaceController = new WorkspaceController();

// All workspace routes require authentication
router.use(authenticate);

router.post('/', (req, res) => workspaceController.createWorkspace(req, res));
router.get('/', (req, res) => workspaceController.getWorkspaces(req, res));
router.get('/:id', (req, res) => workspaceController.getWorkspaceById(req, res));

export default router;
