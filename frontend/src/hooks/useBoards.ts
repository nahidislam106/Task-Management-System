import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  boardApi,
  CreateBoardData,
  CreateColumnData,
  UpdateColumnData,
} from '../api/board.api';

export const useBoard = (id: string) => {
  return useQuery({
    queryKey: ['board', id],
    queryFn: () => boardApi.getBoardById(id),
    enabled: !!id,
    refetchInterval: 10000, // Poll every 10 seconds for updates
  });
};

export const useBoardsByProject = (projectId: string) => {
  return useQuery({
    queryKey: ['boards', 'project', projectId],
    queryFn: () => boardApi.getBoardsByProjectId(projectId),
    enabled: !!projectId,
  });
};

export const useCreateBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateBoardData) => boardApi.createBoard(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['boards', 'project', variables.projectId] });
    },
  });
};

export const useCreateColumn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateColumnData) => boardApi.createColumn(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['board', variables.boardId] });
    },
  });
};

export const useUpdateColumn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateColumnData }) =>
      boardApi.updateColumn(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board'] });
    },
  });
};

export const useDeleteColumn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => boardApi.deleteColumn(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board'] });
    },
  });
};
