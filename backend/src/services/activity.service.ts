import { ActivityLog } from '@prisma/client';
import { prisma } from '../lib/prisma';

export interface GetActivitiesFilters {
  entityType?: string;
  entityId?: string;
  userId?: string;
  taskId?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedActivities {
  activities: ActivityLog[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class ActivityService {
  async getActivities(filters: GetActivitiesFilters): Promise<PaginatedActivities> {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filters.entityType) {
      where.entityType = filters.entityType;
    }

    if (filters.entityId) {
      where.entityId = filters.entityId;
    }

    if (filters.userId) {
      where.userId = filters.userId;
    }

    if (filters.taskId) {
      where.taskId = filters.taskId;
    }

    const [activities, total] = await Promise.all([
      prisma.activityLog.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          task: {
            select: {
              id: true,
              title: true,
            },
          },
        },
        orderBy: { timestamp: 'desc' },
        skip,
        take: limit,
      }),
      prisma.activityLog.count({ where }),
    ]);

    return {
      activities,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getTaskActivities(taskId: string, page: number = 1, limit: number = 20): Promise<PaginatedActivities> {
    return this.getActivities({ taskId, page, limit });
  }
}
