import { Router } from 'express';
import { BoardController } from '../controllers/board.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const boardController = new BoardController();

// All board routes require authentication
router.use(authenticate);

router.post('/', (req, res) => boardController.createBoard(req, res));
router.get('/:id', (req, res) => boardController.getBoardById(req, res));
router.get('/project/:projectId', (req, res) => boardController.getBoardsByProjectId(req, res));

// Column routes
router.post('/columns', (req, res) => boardController.createColumn(req, res));
router.patch('/columns/:id', (req, res) => boardController.updateColumn(req, res));
router.delete('/columns/:id', (req, res) => boardController.deleteColumn(req, res));

export default router;
