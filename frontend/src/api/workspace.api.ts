import { apiClient } from '../lib/api-client';
import { Workspace, Project } from '../types';

export interface CreateWorkspaceData {
  name: string;
}

export interface CreateProjectData {
  name: string;
  description?: string;
  workspaceId: string;
}

export const workspaceApi = {
  createWorkspace: async (data: CreateWorkspaceData): Promise<Workspace> => {
    const response = await apiClient.post<{ success: boolean; data: Workspace }>(
      '/workspaces',
      data
    );
    return response.data.data;
  },

  getWorkspaces: async (): Promise<Workspace[]> => {
    const response = await apiClient.get<{ success: boolean; data: Workspace[] }>('/workspaces');
    return response.data.data;
  },

  getWorkspaceById: async (id: string): Promise<Workspace> => {
    const response = await apiClient.get<{ success: boolean; data: Workspace }>(
      `/workspaces/${id}`
    );
    return response.data.data;
  },

  createProject: async (data: CreateProjectData): Promise<Project> => {
    const response = await apiClient.post<{ success: boolean; data: Project }>('/projects', data);
    return response.data.data;
  },

  getProjectById: async (id: string): Promise<Project> => {
    const response = await apiClient.get<{ success: boolean; data: Project }>(`/projects/${id}`);
    return response.data.data;
  },

  getProjectsByWorkspaceId: async (workspaceId: string): Promise<Project[]> => {
    const response = await apiClient.get<{ success: boolean; data: Project[] }>(
      `/projects/workspace/${workspaceId}`
    );
    return response.data.data;
  },
};
