import { Response } from 'express';
import { NotificationService } from '../services/notification.service';
import { AuthRequest } from '../middleware/auth.middleware';

const notificationService = new NotificationService();

export class NotificationController {
  async getNotifications(req: AuthRequest, res: Response): Promise<void> {
    const filters = {
      userId: req.user!.userId,
      isRead: req.query.isRead === 'true' ? true : req.query.isRead === 'false' ? false : undefined,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };

    const result = await notificationService.getNotifications(filters);
    res.json({
      success: true,
      data: result,
    });
  }

  async markAsRead(req: AuthRequest, res: Response): Promise<void> {
    const notification = await notificationService.markAsRead(req.params.id, req.user!.userId);
    res.json({
      success: true,
      data: notification,
    });
  }

  async markAllAsRead(req: AuthRequest, res: Response): Promise<void> {
    const count = await notificationService.markAllAsRead(req.user!.userId);
    res.json({
      success: true,
      message: `${count} notifications marked as read`,
    });
  }

  async deleteNotification(req: AuthRequest, res: Response): Promise<void> {
    await notificationService.deleteNotification(req.params.id, req.user!.userId);
    res.json({
      success: true,
      message: 'Notification deleted successfully',
    });
  }
}
