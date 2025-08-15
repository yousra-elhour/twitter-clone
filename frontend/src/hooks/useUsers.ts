import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { userService } from '../services/userService';

export const useUser = (username: string) => {
  return useQuery({
    queryKey: ['user', username],
    queryFn: () => userService.getUserByUsername(username),
    enabled: !!username,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const useFollowUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => userService.followUser(userId),
    onSuccess: (_, userId) => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: ['user-followers', userId] });
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
  });
};

export const useUnfollowUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => userService.unfollowUser(userId),
    onSuccess: (_, userId) => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: ['user-followers', userId] });
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
  });
};

export const useUserFollowers = (userId: string) => {
  return useInfiniteQuery({
    queryKey: ['user-followers', userId],
    queryFn: ({ pageParam = 1 }) => 
      userService.getUserFollowers(userId, pageParam),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.pagination.hasMore) {
        return pages.length + 1;
      }
      return undefined;
    },
    enabled: !!userId,
  });
};

export const useUserFollowing = (userId: string) => {
  return useInfiniteQuery({
    queryKey: ['user-following', userId],
    queryFn: ({ pageParam = 1 }) => 
      userService.getUserFollowing(userId, pageParam),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.pagination.hasMore) {
        return pages.length + 1;
      }
      return undefined;
    },
    enabled: !!userId,
  });
};

export const useSearchUsers = (query: string) => {
  return useQuery({
    queryKey: ['search-users', query],
    queryFn: () => userService.searchUsers(query),
    enabled: !!query && query.trim().length > 0,
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};

export const useUserTweets = (userId: string) => {
  return useInfiniteQuery({
    queryKey: ['user-tweets', userId],
    queryFn: ({ pageParam = 1 }) => 
      userService.getUserTweets(userId, pageParam),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.pagination.hasMore) {
        return pages.length + 1;
      }
      return undefined;
    },
    enabled: !!userId,
  });
};

export const useNotifications = () => {
  return useInfiniteQuery({
    queryKey: ['notifications'],
    queryFn: ({ pageParam = 1 }) => 
      userService.getNotifications(pageParam),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.pagination.hasMore) {
        return pages.length + 1;
      }
      return undefined;
    },
    staleTime: 1000 * 60, // 1 minute
  });
};

export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationId: string) => userService.markNotificationAsRead(notificationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['unread-count'] });
    },
  });
};

export const useMarkAllNotificationsAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => userService.markAllNotificationsAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['unread-count'] });
    },
  });
};

export const useUnreadNotificationCount = () => {
  return useQuery({
    queryKey: ['unread-count'],
    queryFn: () => userService.getUnreadNotificationCount(),
    refetchInterval: 1000 * 30, // 30 seconds
    staleTime: 1000 * 10, // 10 seconds
  });
};
