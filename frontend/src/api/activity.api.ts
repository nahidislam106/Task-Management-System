import { apiClient } from '../lib/api-client';
import { ActivityLog, PaginatedResponse } from '../types';

export interface GetActivitiesFilters {
  entityType?: string;
  entityId?: string;
  userId?: string;
  taskId?: string;
  page?: number;
  limit?: number;
}

export const activityApi = {
  getActivities: async (filters?: GetActivitiesFilters): Promise<PaginatedResponse<ActivityLog>> => {
    const response = await apiClient.get<{
      success: boolean;
      data: PaginatedResponse<ActivityLog>;
    }>('/activities', { params: filters });
    return response.data.data;
  },

  getTaskActivities: async (taskId: string, page?: number, limit?: number): Promise<PaginatedResponse<ActivityLog>> => {
    const response = await apiClient.get<{
      success: boolean;
      data: PaginatedResponse<ActivityLog>;
    }>(`/activities/task/${taskId}`, { params: { page, limit } });
    return response.data.data;
  },
};
