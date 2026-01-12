import { Router } from 'express';
import { ActivityController } from '../controllers/activity.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const activityController = new ActivityController();

// All activity routes require authentication
router.use(authenticate);

router.get('/', (req, res) => activityController.getActivities(req, res));
router.get('/task/:taskId', (req, res) => activityController.getTaskActivities(req, res));

export default router;
