import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  workspaceApi,
  CreateWorkspaceData,
  CreateProjectData,
} from '../api/workspace.api';

export const useWorkspaces = () => {
  return useQuery({
    queryKey: ['workspaces'],
    queryFn: workspaceApi.getWorkspaces,
  });
};

export const useWorkspace = (id: string) => {
  return useQuery({
    queryKey: ['workspace', id],
    queryFn: () => workspaceApi.getWorkspaceById(id),
    enabled: !!id,
  });
};

export const useCreateWorkspace = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateWorkspaceData) => workspaceApi.createWorkspace(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workspaces'] });
    },
  });
};

export const useProject = (id: string) => {
  return useQuery({
    queryKey: ['project', id],
    queryFn: () => workspaceApi.getProjectById(id),
    enabled: !!id,
  });
};

export const useProjectsByWorkspace = (workspaceId: string) => {
  return useQuery({
    queryKey: ['projects', 'workspace', workspaceId],
    queryFn: () => workspaceApi.getProjectsByWorkspaceId(workspaceId),
    enabled: !!workspaceId,
  });
};

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProjectData) => workspaceApi.createProject(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projects', 'workspace', variables.workspaceId] });
      queryClient.invalidateQueries({ queryKey: ['workspace', variables.workspaceId] });
    },
  });
};
