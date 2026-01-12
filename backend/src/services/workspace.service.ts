import { Workspace, Project } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { NotFoundError, ForbiddenError } from '../utils/errors.util';

export interface CreateWorkspaceDTO {
  name: string;
}

export interface CreateProjectDTO {
  name: string;
  description?: string;
  workspaceId: string;
}

export class WorkspaceService {
  async createWorkspace(data: CreateWorkspaceDTO, userId: string): Promise<Workspace> {
    const workspace = await prisma.workspace.create({
      data: {
        name: data.name,
        ownerId: userId,
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATED',
        entityType: 'WORKSPACE',
        entityId: workspace.id,
        metadata: { name: workspace.name } as any,
      },
    });

    return workspace;
  }

  async getWorkspaces(userId: string): Promise<Workspace[]> {
    return prisma.workspace.findMany({
      where: { ownerId: userId },
      include: {
        projects: {
          include: {
            boards: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getWorkspaceById(id: string, userId: string): Promise<Workspace> {
    const workspace = await prisma.workspace.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        projects: {
          include: {
            boards: true,
          },
        },
      },
    });

    if (!workspace) {
      throw new NotFoundError('Workspace not found');
    }

    if (workspace.ownerId !== userId) {
      throw new ForbiddenError('You do not have access to this workspace');
    }

    return workspace;
  }

  async createProject(data: CreateProjectDTO, userId: string): Promise<Project> {
    const workspace = await prisma.workspace.findUnique({
      where: { id: data.workspaceId },
    });

    if (!workspace) {
      throw new NotFoundError('Workspace not found');
    }

    if (workspace.ownerId !== userId) {
      throw new ForbiddenError('You do not have access to this workspace');
    }

    const project = await prisma.project.create({
      data: {
        name: data.name,
        description: data.description,
        workspaceId: data.workspaceId,
      },
      include: {
        workspace: true,
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATED',
        entityType: 'PROJECT',
        entityId: project.id,
        metadata: { name: project.name } as any,
      },
    });

    return project;
  }

  async getProjectById(id: string): Promise<Project> {
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        workspace: {
          include: {
            owner: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        boards: {
          include: {
            columns: {
              orderBy: { order: 'asc' },
            },
          },
        },
      },
    });

    if (!project) {
      throw new NotFoundError('Project not found');
    }

    return project;
  }

  async getProjectsByWorkspaceId(workspaceId: string): Promise<Project[]> {
    return prisma.project.findMany({
      where: { workspaceId },
      include: {
        boards: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
