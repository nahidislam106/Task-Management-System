import { Request, Response } from 'express';
import { WorkspaceService } from '../services/workspace.service';
import { AuthRequest } from '../middleware/auth.middleware';

const workspaceService = new WorkspaceService();

export class WorkspaceController {
  async createWorkspace(req: AuthRequest, res: Response): Promise<void> {
    const workspace = await workspaceService.createWorkspace(req.body, req.user!.userId);
    res.status(201).json({
      success: true,
      data: workspace,
    });
  }

  async getWorkspaces(req: AuthRequest, res: Response): Promise<void> {
    const workspaces = await workspaceService.getWorkspaces(req.user!.userId);
    res.json({
      success: true,
      data: workspaces,
    });
  }

  async getWorkspaceById(req: AuthRequest, res: Response): Promise<void> {
    const workspace = await workspaceService.getWorkspaceById(req.params.id, req.user!.userId);
    res.json({
      success: true,
      data: workspace,
    });
  }

  async createProject(req: AuthRequest, res: Response): Promise<void> {
    const project = await workspaceService.createProject(req.body, req.user!.userId);
    res.status(201).json({
      success: true,
      data: project,
    });
  }

  async getProjectById(req: Request, res: Response): Promise<void> {
    const project = await workspaceService.getProjectById(req.params.id);
    res.json({
      success: true,
      data: project,
    });
  }

  async getProjectsByWorkspaceId(req: Request, res: Response): Promise<void> {
    const projects = await workspaceService.getProjectsByWorkspaceId(req.params.workspaceId);
    res.json({
      success: true,
      data: projects,
    });
  }
}
