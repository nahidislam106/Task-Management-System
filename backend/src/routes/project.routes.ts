import { Router } from 'express';
import { WorkspaceController } from '../controllers/workspace.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const workspaceController = new WorkspaceController();

// All project routes require authentication
router.use(authenticate);

router.post('/', (req, res) => workspaceController.createProject(req, res));
router.get('/:id', (req, res) => workspaceController.getProjectById(req, res));
router.get('/workspace/:workspaceId', (req, res) => workspaceController.getProjectsByWorkspaceId(req, res));

export default router;
