import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../store/authStore';

export const useSocket = () => {
  const socketRef = useRef<Socket | null>(null);
  const queryClient = useQueryClient();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      return;
    }

    // Create socket connection
    const socketUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:3000';
    socketRef.current = io(socketUrl, {
      autoConnect: true,
    });

    const socket = socketRef.current;

    // Join user room for notifications
    if (user?.id) {
      socket.emit('join-room', `user-${user.id}`);
    }

    // Listen for real-time events
    socket.on('tweet-liked', (data) => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['tweet', data.tweetId] });
    });

    socket.on('tweet-unliked', (data) => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['tweet', data.tweetId] });
    });

    socket.on('tweet-retweeted', (data) => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['tweet', data.tweetId] });
    });

    socket.on('tweet-commented', (data) => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['tweet', data.tweetId] });
      queryClient.invalidateQueries({ queryKey: ['tweet-comments', data.tweetId] });
    });

    socket.on('new-follower', (data) => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['unread-count'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
    });

    socket.on('new-tweet', (data) => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
    });

    // Handle connection events
    socket.on('connect', () => {
      console.log('Connected to real-time server');
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from real-time server');
    });

    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });

    // Cleanup on unmount
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [isAuthenticated, user?.id, queryClient]);

  return socketRef.current;
};
