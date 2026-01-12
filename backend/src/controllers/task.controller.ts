import { Request, Response } from 'express';
import { TaskService } from '../services/task.service';
import { AuthRequest } from '../middleware/auth.middleware';

const taskService = new TaskService();

export class TaskController {
  async createTask(req: AuthRequest, res: Response): Promise<void> {
    const task = await taskService.createTask(req.body, req.user!.userId);
    res.status(201).json({
      success: true,
      data: task,
    });
  }

  async getTasks(req: Request, res: Response): Promise<void> {
    const filters = {
      columnId: req.query.columnId as string,
      assigneeId: req.query.assigneeId as string,
      status: req.query.status as any,
      priority: req.query.priority as any,
      search: req.query.search as string,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };

    const result = await taskService.getTasks(filters);
    res.json({
      success: true,
      data: result,
    });
  }

  async getTaskById(req: Request, res: Response): Promise<void> {
    const task = await taskService.getTaskById(req.params.id);
    res.json({
      success: true,
      data: task,
    });
  }

  async updateTask(req: AuthRequest, res: Response): Promise<void> {
    const task = await taskService.updateTask(req.params.id, req.body, req.user!.userId);
    res.json({
      success: true,
      data: task,
    });
  }

  async moveTask(req: AuthRequest, res: Response): Promise<void> {
    const { columnId, order } = req.body;
    const task = await taskService.moveTask(req.params.id, columnId, order, req.user!.userId);
    res.json({
      success: true,
      data: task,
    });
  }

  async deleteTask(req: AuthRequest, res: Response): Promise<void> {
    await taskService.deleteTask(req.params.id, req.user!.userId);
    res.json({
      success: true,
      message: 'Task deleted successfully',
    });
  }
}
