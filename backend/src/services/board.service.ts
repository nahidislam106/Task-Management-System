import { Board, Column } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { NotFoundError } from '../utils/errors.util';

export interface CreateBoardDTO {
  name: string;
  projectId: string;
}

export interface CreateColumnDTO {
  title: string;
  boardId: string;
}

export interface UpdateColumnDTO {
  title?: string;
  order?: number;
}

export class BoardService {
  async createBoard(data: CreateBoardDTO, userId: string): Promise<Board> {
    const project = await prisma.project.findUnique({
      where: { id: data.projectId },
    });

    if (!project) {
      throw new NotFoundError('Project not found');
    }

    const board = await prisma.board.create({
      data: {
        name: data.name,
        projectId: data.projectId,
      },
      include: {
        project: true,
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATED',
        entityType: 'BOARD',
        entityId: board.id,
        metadata: { name: board.name } as any,
      },
    });

    return board;
  }

  async getBoardById(id: string): Promise<Board> {
    const board = await prisma.board.findUnique({
      where: { id },
      include: {
        project: {
          include: {
            workspace: true,
          },
        },
        columns: {
          orderBy: { order: 'asc' },
          include: {
            tasks: {
              where: { deletedAt: null },
              orderBy: { order: 'asc' },
              include: {
                assignee: {
                  select: {
                    id: true,
                    name: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!board) {
      throw new NotFoundError('Board not found');
    }

    return board;
  }

  async getBoardsByProjectId(projectId: string): Promise<Board[]> {
    return prisma.board.findMany({
      where: { projectId },
      include: {
        columns: {
          orderBy: { order: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createColumn(data: CreateColumnDTO, userId: string): Promise<Column> {
    const board = await prisma.board.findUnique({
      where: { id: data.boardId },
    });

    if (!board) {
      throw new NotFoundError('Board not found');
    }

    // Get the highest order
    const lastColumn = await prisma.column.findFirst({
      where: { boardId: data.boardId },
      orderBy: { order: 'desc' },
    });

    const order = lastColumn ? lastColumn.order + 1 : 0;

    const column = await prisma.column.create({
      data: {
        title: data.title,
        boardId: data.boardId,
        order,
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATED',
        entityType: 'COLUMN',
        entityId: column.id,
        metadata: { title: column.title } as any,
      },
    });

    return column;
  }

  async updateColumn(id: string, data: UpdateColumnDTO, userId: string): Promise<Column> {
    const column = await prisma.column.findUnique({
      where: { id },
    });

    if (!column) {
      throw new NotFoundError('Column not found');
    }

    const updatedColumn = await prisma.column.update({
      where: { id },
      data,
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId,
        action: 'UPDATED',
        entityType: 'COLUMN',
        entityId: column.id,
        metadata: { changes: data } as any,
      },
    });

    return updatedColumn;
  }

  async deleteColumn(id: string, userId: string): Promise<void> {
    const column = await prisma.column.findUnique({
      where: { id },
      include: {
        tasks: { where: { deletedAt: null } },
      },
    });

    if (!column) {
      throw new NotFoundError('Column not found');
    }

    if (column.tasks.length > 0) {
      throw new Error('Cannot delete column with tasks. Please move or delete tasks first.');
    }

    await prisma.column.delete({
      where: { id },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId,
        action: 'DELETED',
        entityType: 'COLUMN',
        entityId: id,
        metadata: { title: column.title } as any,
      },
    });
  }
}
