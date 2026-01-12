import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi, RegisterData, LoginData } from '../api/auth.api';
import { useAuthStore } from '../store/auth.store';
import { useNavigate } from 'react-router-dom';

export const useRegister = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: RegisterData) => authApi.register(data),
    onSuccess: (response) => {
      setAuth(response.user, response.accessToken, response.refreshToken);
      navigate('/dashboard');
    },
  });
};

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: LoginData) => authApi.login(data),
    onSuccess: (response) => {
      setAuth(response.user, response.accessToken, response.refreshToken);
      navigate('/dashboard');
    },
  });
};

export const useLogout = () => {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const refreshToken = useAuthStore((state) => state.refreshToken);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: () => authApi.logout(refreshToken || ''),
    onSuccess: () => {
      clearAuth();
      navigate('/login');
    },
  });
};

export const useProfile = () => {
  const updateUser = useAuthStore((state) => state.updateUser);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ['profile'],
    queryFn: authApi.getProfile,
    enabled: isAuthenticated,
    onSuccess: (user) => {
      updateUser(user);
    },
  });
};
