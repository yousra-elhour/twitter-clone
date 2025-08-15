import { apiService } from './api';
import { User } from '../types';

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface RegisterData {
  email: string;
  username: string;
  displayName: string;
  password: string;
}

export interface LoginData {
  identifier: string; // email or username
  password: string;
}

export interface UpdateProfileData {
  displayName?: string;
  bio?: string;
  location?: string;
  website?: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

class AuthService {
  async register(data: RegisterData): Promise<AuthResponse> {
    return apiService.post<AuthResponse>('/api/auth/register', data, false);
  }

  async login(data: LoginData): Promise<AuthResponse> {
    return apiService.post<AuthResponse>('/api/auth/login', data, false);
  }

  async getCurrentUser(): Promise<{ user: User }> {
    return apiService.get<{ user: User }>('/api/auth/me');
  }

  async updateProfile(data: UpdateProfileData): Promise<{ message: string; user: User }> {
    return apiService.put<{ message: string; user: User }>('/api/auth/profile', data);
  }

  async changePassword(data: ChangePasswordData): Promise<{ message: string }> {
    return apiService.put<{ message: string }>('/api/auth/password', data);
  }

  async logout(): Promise<{ message: string }> {
    return apiService.post<{ message: string }>('/api/auth/logout');
  }
}

export const authService = new AuthService();
