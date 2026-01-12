import { apiClient } from '../lib/api-client';
import { Notification, PaginatedResponse } from '../types';

export interface GetNotificationsFilters {
  isRead?: boolean;
  page?: number;
  limit?: number;
}

export interface NotificationsResponse extends PaginatedResponse<Notification> {
  unreadCount: number;
}

export const notificationApi = {
  getNotifications: async (filters?: GetNotificationsFilters): Promise<NotificationsResponse> => {
    const response = await apiClient.get<{
      success: boolean;
      data: NotificationsResponse;
    }>('/notifications', { params: filters });
    return response.data.data;
  },

  markAsRead: async (id: string): Promise<Notification> => {
    const response = await apiClient.patch<{ success: boolean; data: Notification }>(
      `/notifications/${id}/read`
    );
    return response.data.data;
  },

  markAllAsRead: async (): Promise<void> => {
    await apiClient.post('/notifications/read-all');
  },

  deleteNotification: async (id: string): Promise<void> => {
    await apiClient.delete(`/notifications/${id}`);
  },
};
