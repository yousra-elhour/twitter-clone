import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authService, RegisterData, LoginData, UpdateProfileData, ChangePasswordData } from '../services/authService';
import { useAuthStore } from '../store/authStore';

export const useRegister = () => {
  const { login } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: RegisterData) => {
      console.log('📝 Register attempt with data:', data);
      return authService.register(data);
    },
    onSuccess: (response) => {
      console.log('✅ Registration successful:', response);
      login(response.user, response.token);
      navigate('/home');
    },
    onError: (error) => {
      console.error('❌ Registration failed:', error);
    },
  });
};

export const useLogin = () => {
  const { login } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: LoginData) => {
      console.log('🔐 Login attempt with data:', data);
      return authService.login(data);
    },
    onSuccess: (response) => {
      console.log('✅ Login successful:', response);
      login(response.user, response.token);
      navigate('/home');
    },
    onError: (error) => {
      console.error('❌ Login failed:', error);
    },
  });
};

export const useLogout = () => {
  const { logout } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      logout();
      queryClient.clear();
      navigate('/');
    },
    onError: () => {
      // Even if logout request fails, clear local state
      logout();
      queryClient.clear();
      navigate('/');
    },
  });
};

export const useCurrentUser = () => {
  const { isAuthenticated, setLoading } = useAuthStore();

  return useQuery({
    queryKey: ['currentUser'],
    queryFn: () => authService.getCurrentUser(),
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5, // 5 minutes
    onSettled: () => setLoading(false),
  });
};

export const useUpdateProfile = () => {
  const { updateUser } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateProfileData) => authService.updateProfile(data),
    onSuccess: (response) => {
      updateUser(response.user);
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: (data: ChangePasswordData) => authService.changePassword(data),
  });
};
