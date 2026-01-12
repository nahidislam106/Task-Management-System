import { Request, Response } from 'express';
import { ActivityService } from '../services/activity.service';

const activityService = new ActivityService();

export class ActivityController {
  async getActivities(req: Request, res: Response): Promise<void> {
    const filters = {
      entityType: req.query.entityType as string,
      entityId: req.query.entityId as string,
      userId: req.query.userId as string,
      taskId: req.query.taskId as string,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };

    const result = await activityService.getActivities(filters);
    res.json({
      success: true,
      data: result,
    });
  }

  async getTaskActivities(req: Request, res: Response): Promise<void> {
    const { taskId } = req.params;
    const page = req.query.page ? parseInt(req.query.page as string) : undefined;
    const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;

    const result = await activityService.getTaskActivities(taskId, page, limit);
    res.json({
      success: true,
      data: result,
    });
  }
}
