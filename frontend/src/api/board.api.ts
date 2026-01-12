import { apiClient } from '../lib/api-client';
import { Board, Column } from '../types';

export interface CreateBoardData {
  name: string;
  projectId: string;
}

export interface CreateColumnData {
  title: string;
  boardId: string;
}

export interface UpdateColumnData {
  title?: string;
  order?: number;
}

export const boardApi = {
  createBoard: async (data: CreateBoardData): Promise<Board> => {
    const response = await apiClient.post<{ success: boolean; data: Board }>('/boards', data);
    return response.data.data;
  },

  getBoardById: async (id: string): Promise<Board> => {
    const response = await apiClient.get<{ success: boolean; data: Board }>(`/boards/${id}`);
    return response.data.data;
  },

  getBoardsByProjectId: async (projectId: string): Promise<Board[]> => {
    const response = await apiClient.get<{ success: boolean; data: Board[] }>(
      `/boards/project/${projectId}`
    );
    return response.data.data;
  },

  createColumn: async (data: CreateColumnData): Promise<Column> => {
    const response = await apiClient.post<{ success: boolean; data: Column }>(
      '/boards/columns',
      data
    );
    return response.data.data;
  },

  updateColumn: async (id: string, data: UpdateColumnData): Promise<Column> => {
    const response = await apiClient.patch<{ success: boolean; data: Column }>(
      `/boards/columns/${id}`,
      data
    );
    return response.data.data;
  },

  deleteColumn: async (id: string): Promise<void> => {
    await apiClient.delete(`/boards/columns/${id}`);
  },
};
