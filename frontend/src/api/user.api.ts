import { apiClient } from '../lib/api-client';
import { User } from '../types';

export const userApi = {
  getUsers: async (): Promise<User[]> => {
    const response = await apiClient.get<{ success: boolean; data: User[] }>('/users');
    return response.data.data;
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await apiClient.get<{ success: boolean; data: User }>(`/users/${id}`);
    return response.data.data;
  },
};
