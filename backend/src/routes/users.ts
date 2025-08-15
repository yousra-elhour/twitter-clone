import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { UserService } from '../services/userService.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const userService = new UserService();

export default async function userRoutes(fastify: FastifyInstance) {
  // Get user by username
  fastify.get<{ Params: { username: string } }>('/users/:username', {
    preHandler: [optionalAuth],
  }, async (request: FastifyRequest<{ Params: { username: string } }>, reply: FastifyReply) => {
    try {
      const user = await userService.getUserByUsername(
        request.params.username,
        request.authenticatedUser?.userId
      );
      reply.send(user);
    } catch (error: any) {
      reply.status(404).send({
        error: 'User not found',
        message: error.message,
      });
    }
  });

  // Get user tweets by username
  fastify.get<{ Params: { username: string }; Querystring: { page?: string; limit?: string } }>('/users/:username/tweets', {
    preHandler: [optionalAuth],
  }, async (request: FastifyRequest<{ Params: { username: string }; Querystring: { page?: string; limit?: string } }>, reply: FastifyReply) => {
    try {
      const page = parseInt(request.query.page || '1');
      const limit = parseInt(request.query.limit || '20');
      
      const user = await userService.getUserByUsername(request.params.username);
      if (!user) {
        return reply.status(404).send({ error: 'User not found' });
      }

      const tweets = await userService.getUserTweets(
        user.id,
        request.authenticatedUser?.userId,
        page,
        limit
      );

      reply.send({
        tweets,
        pagination: {
          page,
          limit,
          hasMore: tweets.length === limit,
        },
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to get user tweets',
        message: error.message,
      });
    }
  });

  // Check follow status
  fastify.get<{ Params: { id: string } }>('/users/:id/follow-status', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      const isFollowing = await userService.isFollowing(
        request.authenticatedUser!.userId,
        request.params.id
      );
      reply.send({ isFollowing });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to check follow status',
        message: error.message,
      });
    }
  });

  // Update user profile
  fastify.put<{ Body: any }>('/users/profile', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Body: any }>, reply: FastifyReply) => {
    try {
      const updatedUser = await userService.updateProfile(
        request.authenticatedUser!.userId,
        request.body
      );
      reply.send({ user: updatedUser });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to update profile',
        message: error.message,
      });
    }
  });

  // Follow user
  fastify.post<{ Params: { id: string } }>('/users/:id/follow', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      await userService.followUser(request.authenticatedUser!.userId, request.params.id);
      reply.send({
        message: 'User followed successfully',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to follow user',
        message: error.message,
      });
    }
  });

  // Unfollow user
  fastify.delete<{ Params: { id: string } }>('/users/:id/follow', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      await userService.unfollowUser(request.authenticatedUser!.userId, request.params.id);
      reply.send({
        message: 'User unfollowed successfully',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to unfollow user',
        message: error.message,
      });
    }
  });

  // Get user followers
  fastify.get<{ Params: { id: string }; Querystring: { page?: string; limit?: string } }>('/users/:id/followers', {
    preHandler: [optionalAuth],
  }, async (request: FastifyRequest<{ Params: { id: string }; Querystring: { page?: string; limit?: string } }>, reply: FastifyReply) => {
    try {
      const page = parseInt(request.query.page || '1');
      const limit = parseInt(request.query.limit || '20');
      
      const followers = await userService.getUserFollowers(request.params.id, page, limit);
      reply.send({
        followers,
        pagination: {
          page,
          limit,
          hasMore: followers.length === limit,
        },
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to get followers',
        message: error.message,
      });
    }
  });

  // Get user following
  fastify.get<{ Params: { id: string }; Querystring: { page?: string; limit?: string } }>('/users/:id/following', {
    preHandler: [optionalAuth],
  }, async (request: FastifyRequest<{ Params: { id: string }; Querystring: { page?: string; limit?: string } }>, reply: FastifyReply) => {
    try {
      const page = parseInt(request.query.page || '1');
      const limit = parseInt(request.query.limit || '20');
      
      const following = await userService.getUserFollowing(request.params.id, page, limit);
      reply.send({
        following,
        pagination: {
          page,
          limit,
          hasMore: following.length === limit,
        },
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to get following',
        message: error.message,
      });
    }
  });

  // Search users
  fastify.get<{ Querystring: { q: string; page?: string; limit?: string } }>('/users/search', {
    preHandler: [optionalAuth],
  }, async (request: FastifyRequest<{ Querystring: { q: string; page?: string; limit?: string } }>, reply: FastifyReply) => {
    try {
      const { q: query } = request.query;
      const page = parseInt(request.query.page || '1');
      const limit = parseInt(request.query.limit || '20');

      if (!query || query.trim().length === 0) {
        return reply.status(400).send({
          error: 'Invalid search query',
          message: 'Search query is required',
        });
      }

      const users = await userService.searchUsers(
        query.trim(),
        request.authenticatedUser?.userId,
        page,
        limit
      );

      reply.send({
        users,
        query: query.trim(),
        pagination: {
          page,
          limit,
          hasMore: users.length === limit,
        },
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to search users',
        message: error.message,
      });
    }
  });



  // Get notifications
  fastify.get<{ Querystring: { page?: string; limit?: string } }>('/notifications', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Querystring: { page?: string; limit?: string } }>, reply: FastifyReply) => {
    try {
      const page = parseInt(request.query.page || '1');
      const limit = parseInt(request.query.limit || '20');
      
      const notifications = await userService.getUserNotifications(
        request.authenticatedUser!.userId,
        page,
        limit
      );

      reply.send({
        notifications,
        pagination: {
          page,
          limit,
          hasMore: notifications.length === limit,
        },
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to get notifications',
        message: error.message,
      });
    }
  });

  // Mark notification as read
  fastify.put<{ Params: { id: string } }>('/notifications/:id/read', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      await userService.markNotificationAsRead(request.authenticatedUser!.userId, request.params.id);
      reply.send({
        message: 'Notification marked as read',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to mark notification as read',
        message: error.message,
      });
    }
  });

  // Mark all notifications as read
  fastify.put('/notifications/read-all', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await userService.markAllNotificationsAsRead(request.authenticatedUser!.userId);
      reply.send({
        message: 'All notifications marked as read',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to mark notifications as read',
        message: error.message,
      });
    }
  });

  // Get unread notification count
  fastify.get('/notifications/unread-count', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const count = await userService.getUnreadNotificationCount(request.authenticatedUser!.userId);
      reply.send({ count });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to get unread count',
        message: error.message,
      });
    }
  });

  // Get trending hashtags
  fastify.get('/trending', {
    preHandler: [optionalAuth],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const hashtags = await userService.getTrendingHashtags();
      reply.send({ hashtags });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to get trending hashtags',
        message: error.message,
      });
    }
  });

  // Search everything (users, hashtags, tweets)
  fastify.get<{ Querystring: { q: string; type?: string; page?: string; limit?: string } }>('/search', {
    preHandler: [optionalAuth],
  }, async (request: FastifyRequest<{ Querystring: { q: string; type?: string; page?: string; limit?: string } }>, reply: FastifyReply) => {
    try {
      const { q: query, type = 'all' } = request.query;
      const page = parseInt(request.query.page || '1');
      const limit = parseInt(request.query.limit || '20');

      if (!query || query.trim().length === 0) {
        return reply.status(400).send({
          error: 'Invalid search query',
          message: 'Search query is required',
        });
      }

      const results = await userService.searchAll(
        query.trim(),
        type,
        request.authenticatedUser?.userId,
        page,
        limit
      );

      reply.send({
        results,
        query: query.trim(),
        type,
        pagination: {
          page,
          limit,
        },
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to search',
        message: error.message,
      });
    }
  });

  // Get user bookmarks
  fastify.get('/bookmarks', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const bookmarks = await userService.getUserBookmarks(request.authenticatedUser!.userId);
      reply.send({ bookmarks });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to get bookmarks',
        message: error.message,
      });
    }
  });

  // Add bookmark
  fastify.post<{ Params: { tweetId: string } }>('/bookmarks/:tweetId', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { tweetId: string } }>, reply: FastifyReply) => {
    try {
      await userService.addBookmark(request.authenticatedUser!.userId, request.params.tweetId);
      reply.send({ message: 'Tweet bookmarked successfully' });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to bookmark tweet',
        message: error.message,
      });
    }
  });

  // Remove bookmark
  fastify.delete<{ Params: { tweetId: string } }>('/bookmarks/:tweetId', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { tweetId: string } }>, reply: FastifyReply) => {
    try {
      await userService.removeBookmark(request.authenticatedUser!.userId, request.params.tweetId);
      reply.send({ message: 'Tweet removed from bookmarks' });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to remove bookmark',
        message: error.message,
      });
    }
  });
}
