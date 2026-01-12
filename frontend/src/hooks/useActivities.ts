import { useQuery } from '@tanstack/react-query';
import { activityApi, GetActivitiesFilters } from '../api/activity.api';

export const useActivities = (filters?: GetActivitiesFilters) => {
  return useQuery({
    queryKey: ['activities', filters],
    queryFn: () => activityApi.getActivities(filters),
  });
};

export const useTaskActivities = (taskId: string, page?: number, limit?: number) => {
  return useQuery({
    queryKey: ['activities', 'task', taskId, page, limit],
    queryFn: () => activityApi.getTaskActivities(taskId, page, limit),
    enabled: !!taskId,
  });
};
