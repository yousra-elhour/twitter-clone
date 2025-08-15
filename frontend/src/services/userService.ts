import { apiService } from './api';
import { User, Tweet, Notification } from '../types';

class UserService {
  async getUserByUsername(username: string): Promise<{ user: User }> {
    return apiService.get<{ user: User }>(`/api/users/${username}`);
  }

  async followUser(userId: string): Promise<{ message: string }> {
    return apiService.post<{ message: string }>(`/api/users/${userId}/follow`);
  }

  async unfollowUser(userId: string): Promise<{ message: string }> {
    return apiService.delete<{ message: string }>(`/api/users/${userId}/follow`);
  }

  async getUserFollowers(userId: string, page?: number, limit?: number): Promise<{ followers: User[]; pagination: any }> {
    const searchParams = new URLSearchParams();
    if (page) searchParams.append('page', page.toString());
    if (limit) searchParams.append('limit', limit.toString());

    const queryString = searchParams.toString();
    const endpoint = `/api/users/${userId}/followers${queryString ? `?${queryString}` : ''}`;
    
    return apiService.get<{ followers: User[]; pagination: any }>(endpoint);
  }

  async getUserFollowing(userId: string, page?: number, limit?: number): Promise<{ following: User[]; pagination: any }> {
    const searchParams = new URLSearchParams();
    if (page) searchParams.append('page', page.toString());
    if (limit) searchParams.append('limit', limit.toString());

    const queryString = searchParams.toString();
    const endpoint = `/api/users/${userId}/following${queryString ? `?${queryString}` : ''}`;
    
    return apiService.get<{ following: User[]; pagination: any }>(endpoint);
  }

  async searchUsers(query: string, page?: number, limit?: number): Promise<{ users: User[]; query: string; pagination: any }> {
    const searchParams = new URLSearchParams();
    searchParams.append('q', query);
    if (page) searchParams.append('page', page.toString());
    if (limit) searchParams.append('limit', limit.toString());

    const queryString = searchParams.toString();
    const endpoint = `/api/users/search?${queryString}`;
    
    return apiService.get<{ users: User[]; query: string; pagination: any }>(endpoint);
  }

  async getUserTweets(userId: string, page?: number, limit?: number): Promise<{ tweets: Tweet[]; pagination: any }> {
    const searchParams = new URLSearchParams();
    if (page) searchParams.append('page', page.toString());
    if (limit) searchParams.append('limit', limit.toString());

    const queryString = searchParams.toString();
    const endpoint = `/api/users/${userId}/tweets${queryString ? `?${queryString}` : ''}`;
    
    return apiService.get<{ tweets: Tweet[]; pagination: any }>(endpoint);
  }

  async getNotifications(page?: number, limit?: number): Promise<{ notifications: Notification[]; pagination: any }> {
    const searchParams = new URLSearchParams();
    if (page) searchParams.append('page', page.toString());
    if (limit) searchParams.append('limit', limit.toString());

    const queryString = searchParams.toString();
    const endpoint = `/api/notifications${queryString ? `?${queryString}` : ''}`;
    
    return apiService.get<{ notifications: Notification[]; pagination: any }>(endpoint);
  }

  async markNotificationAsRead(notificationId: string): Promise<{ message: string }> {
    return apiService.put<{ message: string }>(`/api/notifications/${notificationId}/read`);
  }

  async markAllNotificationsAsRead(): Promise<{ message: string }> {
    return apiService.put<{ message: string }>('/api/notifications/read-all');
  }

  async getUnreadNotificationCount(): Promise<{ count: number }> {
    return apiService.get<{ count: number }>('/api/notifications/unread-count');
  }
}

export const userService = new UserService();
