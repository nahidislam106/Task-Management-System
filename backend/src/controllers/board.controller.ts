import { Request, Response } from 'express';
import { BoardService } from '../services/board.service';
import { AuthRequest } from '../middleware/auth.middleware';

const boardService = new BoardService();

export class BoardController {
  async createBoard(req: AuthRequest, res: Response): Promise<void> {
    const board = await boardService.createBoard(req.body, req.user!.userId);
    res.status(201).json({
      success: true,
      data: board,
    });
  }

  async getBoardById(req: Request, res: Response): Promise<void> {
    const board = await boardService.getBoardById(req.params.id);
    res.json({
      success: true,
      data: board,
    });
  }

  async getBoardsByProjectId(req: Request, res: Response): Promise<void> {
    const boards = await boardService.getBoardsByProjectId(req.params.projectId);
    res.json({
      success: true,
      data: boards,
    });
  }

  async createColumn(req: AuthRequest, res: Response): Promise<void> {
    const column = await boardService.createColumn(req.body, req.user!.userId);
    res.status(201).json({
      success: true,
      data: column,
    });
  }

  async updateColumn(req: AuthRequest, res: Response): Promise<void> {
    const column = await boardService.updateColumn(req.params.id, req.body, req.user!.userId);
    res.json({
      success: true,
      data: column,
    });
  }

  async deleteColumn(req: AuthRequest, res: Response): Promise<void> {
    await boardService.deleteColumn(req.params.id, req.user!.userId);
    res.json({
      success: true,
      message: 'Column deleted successfully',
    });
  }
}
