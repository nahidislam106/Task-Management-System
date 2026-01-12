import { Task, TaskStatus, Priority } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { NotFoundError } from '../utils/errors.util';

export interface CreateTaskDTO {
  title: string;
  description?: string;
  columnId: string;
  assigneeId?: string;
  priority?: Priority;
  status?: TaskStatus;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  columnId?: string;
  assigneeId?: string | null;
  priority?: Priority;
  status?: TaskStatus;
  order?: number;
}

export interface GetTasksFilters {
  columnId?: string;
  assigneeId?: string;
  status?: TaskStatus;
  priority?: Priority;
  search?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedTasks {
  tasks: Task[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class TaskService {
  async createTask(data: CreateTaskDTO, userId: string): Promise<Task> {
    // Verify column exists
    const column = await prisma.column.findUnique({
      where: { id: data.columnId },
    });

    if (!column) {
      throw new NotFoundError('Column not found');
    }

    // Get the highest order in the column
    const lastTask = await prisma.task.findFirst({
      where: { columnId: data.columnId, deletedAt: null },
      orderBy: { order: 'desc' },
    });

    const order = lastTask ? lastTask.order + 1 : 0;

    const task = await prisma.task.create({
      data: {
        title: data.title,
        description: data.description,
        columnId: data.columnId,
        assigneeId: data.assigneeId,
        priority: data.priority || Priority.MEDIUM,
        status: data.status || TaskStatus.TODO,
        order,
      },
      include: {
        assignee: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        column: true,
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATED',
        entityType: 'TASK',
        entityId: task.id,
        taskId: task.id,
        metadata: { title: task.title } as any,
      },
    });

    // Create notification for assignee
    if (data.assigneeId && data.assigneeId !== userId) {
      await prisma.notification.create({
        data: {
          userId: data.assigneeId,
          message: `You have been assigned to task: ${task.title}`,
        },
      });
    }

    return task;
  }

  async getTasks(filters: GetTasksFilters): Promise<PaginatedTasks> {
    const page = filters.page || 1;
    const limit = filters.limit || 50;
    const skip = (page - 1) * limit;

    const where: any = {
      deletedAt: null,
    };

    if (filters.columnId) {
      where.columnId = filters.columnId;
    }

    if (filters.assigneeId) {
      where.assigneeId = filters.assigneeId;
    }

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.priority) {
      where.priority = filters.priority;
    }

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        include: {
          assignee: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          column: true,
        },
        orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
        skip,
        take: limit,
      }),
      prisma.task.count({ where }),
    ]);

    return {
      tasks,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getTaskById(id: string): Promise<Task> {
    const task = await prisma.task.findFirst({
      where: { id, deletedAt: null },
      include: {
        assignee: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        column: {
          include: {
            board: {
              include: {
                project: true,
              },
            },
          },
        },
      },
    });

    if (!task) {
      throw new NotFoundError('Task not found');
    }

    return task;
  }

  async updateTask(id: string, data: UpdateTaskDTO, userId: string): Promise<Task> {
    const existingTask = await this.getTaskById(id);

    const updateData: any = {};

    if (data.title !== undefined) updateData.title = data.title;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.priority !== undefined) updateData.priority = data.priority;
    if (data.status !== undefined) updateData.status = data.status;
    if (data.assigneeId !== undefined) updateData.assigneeId = data.assigneeId;
    if (data.order !== undefined) updateData.order = data.order;

    // Handle column change
    if (data.columnId && data.columnId !== existingTask.columnId) {
      const column = await prisma.column.findUnique({
        where: { id: data.columnId },
      });

      if (!column) {
        throw new NotFoundError('Column not found');
      }

      updateData.columnId = data.columnId;

      // Get the highest order in the new column
      const lastTask = await prisma.task.findFirst({
        where: { columnId: data.columnId, deletedAt: null },
        orderBy: { order: 'desc' },
      });

      updateData.order = lastTask ? lastTask.order + 1 : 0;
    }

    const task = await prisma.task.update({
      where: { id },
      data: updateData,
      include: {
        assignee: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        column: true,
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId,
        action: 'UPDATED',
        entityType: 'TASK',
        entityId: task.id,
        taskId: task.id,
        metadata: { changes: data } as any,
      },
    });

    // Create notification for assignee if changed
    if (data.assigneeId && data.assigneeId !== existingTask.assigneeId) {
      await prisma.notification.create({
        data: {
          userId: data.assigneeId,
          message: `You have been assigned to task: ${task.title}`,
        },
      });
    }

    return task;
  }

  async moveTask(id: string, columnId: string, order: number, userId: string): Promise<Task> {
    const task = await this.getTaskById(id);

    // Get the old column title
    const oldColumn = await prisma.column.findUnique({
      where: { id: task.columnId },
      select: { title: true },
    });

    // Verify column exists
    const column = await prisma.column.findUnique({
      where: { id: columnId },
    });

    if (!column) {
      throw new NotFoundError('Column not found');
    }

    // If moving to a different column, adjust orders in both columns
    if (task.columnId !== columnId) {
      // Shift tasks in the new column
      await prisma.task.updateMany({
        where: {
          columnId,
          order: { gte: order },
          deletedAt: null,
        },
        data: {
          order: { increment: 1 },
        },
      });

      // Shift tasks in the old column
      await prisma.task.updateMany({
        where: {
          columnId: task.columnId,
          order: { gt: task.order },
          deletedAt: null,
        },
        data: {
          order: { decrement: 1 },
        },
      });
    } else {
      // Moving within the same column
      if (order > task.order) {
        // Moving down
        await prisma.task.updateMany({
          where: {
            columnId,
            order: { gt: task.order, lte: order },
            deletedAt: null,
          },
          data: {
            order: { decrement: 1 },
          },
        });
      } else if (order < task.order) {
        // Moving up
        await prisma.task.updateMany({
          where: {
            columnId,
            order: { gte: order, lt: task.order },
            deletedAt: null,
          },
          data: {
            order: { increment: 1 },
          },
        });
      }
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: { columnId, order },
      include: {
        assignee: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        column: true,
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId,
        action: 'MOVED',
        entityType: 'TASK',
        entityId: task.id,
        taskId: task.id,
        metadata: {
          fromColumn: oldColumn?.title || 'Unknown',
          toColumn: column.title,
        } as any,
      },
    });

    return updatedTask;
  }

  async deleteTask(id: string, userId: string): Promise<void> {
    const task = await this.getTaskById(id);

    // Soft delete
    await prisma.task.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId,
        action: 'DELETED',
        entityType: 'TASK',
        entityId: id,
        metadata: { title: task.title } as any,
      },
    });
  }
}
