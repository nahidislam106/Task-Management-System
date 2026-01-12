import { apiClient } from '../lib/api-client';
import { Task, Priority, TaskStatus, PaginatedResponse } from '../types';

export interface CreateTaskData {
  title: string;
  description?: string;
  columnId: string;
  assigneeId?: string;
  priority?: Priority;
  status?: TaskStatus;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  columnId?: string;
  assigneeId?: string | null;
  priority?: Priority;
  status?: TaskStatus;
  order?: number;
}

export interface MoveTaskData {
  columnId: string;
  order: number;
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

export const taskApi = {
  createTask: async (data: CreateTaskData): Promise<Task> => {
    const response = await apiClient.post<{ success: boolean; data: Task }>('/tasks', data);
    return response.data.data;
  },

  getTasks: async (filters?: GetTasksFilters): Promise<PaginatedResponse<Task>> => {
    const response = await apiClient.get<{ success: boolean; data: PaginatedResponse<Task> }>(
      '/tasks',
      { params: filters }
    );
    return response.data.data;
  },

  getTaskById: async (id: string): Promise<Task> => {
    const response = await apiClient.get<{ success: boolean; data: Task }>(`/tasks/${id}`);
    return response.data.data;
  },

  updateTask: async (id: string, data: UpdateTaskData): Promise<Task> => {
    const response = await apiClient.patch<{ success: boolean; data: Task }>(`/tasks/${id}`, data);
    return response.data.data;
  },

  moveTask: async (id: string, data: MoveTaskData): Promise<Task> => {
    const response = await apiClient.post<{ success: boolean; data: Task }>(
      `/tasks/${id}/move`,
      data
    );
    return response.data.data;
  },

  deleteTask: async (id: string): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },
};
