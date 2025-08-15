import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { TweetService } from '../services/tweetService.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import multer from 'multer';
import {
  createTweetSchema,
  updateTweetSchema,
  createCommentSchema,
  createPollSchema,
  votePollSchema,
  getFeedSchema,
  CreateTweetInput,
  UpdateTweetInput,
  CreateCommentInput,
  CreatePollInput,
  VotePollInput,
  GetFeedInput,
} from '../schemas/tweet.js';

const tweetService = new TweetService();

export default async function tweetRoutes(fastify: FastifyInstance) {
  // Create tweet with media upload
  fastify.post('/tweets/upload', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const parts = request.files();
      const fields: any = {};
      const imageUrls: string[] = [];
      const videoUrls: string[] = [];
      
      for await (const part of parts) {
        if (part.type === 'file' && part.fieldname === 'media') {
          // Generate unique filename
          const timestamp = Date.now();
          const randomNum = Math.round(Math.random() * 1E9);
          const ext = part.filename?.split('.').pop() || '';
          const filename = `${timestamp}-${randomNum}.${ext}`;
          
          // For now, just create placeholder URLs
          // In production, you'd upload to cloud storage
          const mediaUrl = `http://localhost:3000/uploads/${filename}`;
          
          if (part.mimetype?.startsWith('image/')) {
            imageUrls.push(mediaUrl);
          } else if (part.mimetype?.startsWith('video/')) {
            videoUrls.push(mediaUrl);
          }
        } else if (part.type === 'field') {
          fields[part.fieldname] = part.value;
        }
      }
      
      // Create tweet with media
      const tweetData = {
        content: fields.content || '',
        images: imageUrls,
        videos: videoUrls,
        poll: fields.poll ? JSON.parse(fields.poll) : undefined,
      };
      
      const tweet = await tweetService.createTweet(request.authenticatedUser!.userId, tweetData);
      reply.status(201).send(tweet);
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to create tweet with media',
        message: error.message,
      });
    }
  });

  // Create tweet
  fastify.post<{ Body: CreateTweetInput }>('/tweets', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Body: CreateTweetInput }>, reply: FastifyReply) => {
    try {
      // Validate request body with Zod
      const validatedBody = createTweetSchema.parse(request.body);
      const tweet = await tweetService.createTweet(request.authenticatedUser!.userId, validatedBody);
      reply.status(201).send({
        message: 'Tweet created successfully',
        tweet,
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to create tweet',
        message: error.message,
      });
    }
  });

  // Get feed
  fastify.get<{ Querystring: GetFeedInput }>('/tweets/feed', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Querystring: GetFeedInput }>, reply: FastifyReply) => {
    try {
      // Validate query parameters with Zod
      const validatedQuery = getFeedSchema.parse(request.query);
      const { page, limit, type } = validatedQuery;
      const tweets = await tweetService.getFeed(request.authenticatedUser!.userId, page, limit, type);
      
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
        error: 'Failed to get feed',
        message: error.message,
      });
    }
  });

  // Get specific tweet
  fastify.get<{ Params: { id: string } }>('/tweets/:id', {
    preHandler: [optionalAuth],
  }, async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      const tweet = await tweetService.getTweet(
        request.params.id,
        request.authenticatedUser?.userId
      );
      reply.send({ tweet });
    } catch (error: any) {
      reply.status(404).send({
        error: 'Tweet not found',
        message: error.message,
      });
    }
  });

  // Update tweet
  fastify.put<{ Params: { id: string }; Body: UpdateTweetInput }>('/tweets/:id', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string }; Body: UpdateTweetInput }>, reply: FastifyReply) => {
    try {
      // Implementation for updating tweets would go here
      reply.status(501).send({
        error: 'Not implemented',
        message: 'Tweet editing not yet implemented',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to update tweet',
        message: error.message,
      });
    }
  });

  // Delete tweet
  fastify.delete<{ Params: { id: string } }>('/tweets/:id', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      await tweetService.deleteTweet(request.authenticatedUser!.userId, request.params.id);
      reply.send({
        message: 'Tweet deleted successfully',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to delete tweet',
        message: error.message,
      });
    }
  });

  // Like tweet
  fastify.post<{ Params: { id: string } }>('/tweets/:id/like', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      await tweetService.likeTweet(request.authenticatedUser!.userId, request.params.id);
      reply.send({
        message: 'Tweet liked successfully',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to like tweet',
        message: error.message,
      });
    }
  });

  // Unlike tweet
  fastify.delete<{ Params: { id: string } }>('/tweets/:id/like', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      await tweetService.unlikeTweet(request.authenticatedUser!.userId, request.params.id);
      reply.send({
        message: 'Tweet unliked successfully',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to unlike tweet',
        message: error.message,
      });
    }
  });

  // Retweet
  fastify.post<{ Params: { id: string }; Body: { comment?: string } }>('/tweets/:id/retweet', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string }; Body: { comment?: string } }>, reply: FastifyReply) => {
    try {
      await tweetService.retweetTweet(
        request.authenticatedUser!.userId,
        request.params.id,
        request.body.comment
      );
      reply.send({
        message: 'Tweet retweeted successfully',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to retweet',
        message: error.message,
      });
    }
  });

  // Undo retweet
  fastify.delete<{ Params: { id: string } }>('/tweets/:id/retweet', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      await tweetService.undoRetweet(request.authenticatedUser!.userId, request.params.id);
      reply.send({
        message: 'Retweet undone successfully',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to undo retweet',
        message: error.message,
      });
    }
  });

  // Comment on tweet
  fastify.post<{ Params: { id: string }; Body: CreateCommentInput }>('/tweets/:id/comments', {

    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string }; Body: CreateCommentInput }>, reply: FastifyReply) => {
    try {
      const comment = await tweetService.createComment(
        request.authenticatedUser!.userId,
        request.params.id,
        request.body
      );
      reply.status(201).send({
        message: 'Comment created successfully',
        comment,
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to create comment',
        message: error.message,
      });
    }
  });

  // Get tweet comments
  fastify.get<{ Params: { id: string }; Querystring: { page?: string; limit?: string } }>('/tweets/:id/comments', {
    preHandler: [optionalAuth],
  }, async (request: FastifyRequest<{ Params: { id: string }; Querystring: { page?: string; limit?: string } }>, reply: FastifyReply) => {
    try {
      const page = parseInt(request.query.page || '1');
      const limit = parseInt(request.query.limit || '20');
      
      const comments = await tweetService.getTweetComments(request.params.id, page, limit);
      reply.send({
        comments,
        pagination: {
          page,
          limit,
          hasMore: comments.length === limit,
        },
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to get comments',
        message: error.message,
      });
    }
  });

  // Create poll
  fastify.post<{ Body: CreatePollInput }>('/polls', {

    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Body: CreatePollInput }>, reply: FastifyReply) => {
    try {
      const poll = await tweetService.createPoll(request.authenticatedUser!.userId, request.body);
      reply.status(201).send({
        message: 'Poll created successfully',
        poll,
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to create poll',
        message: error.message,
      });
    }
  });

  // Vote on poll
  fastify.post<{ Params: { id: string }; Body: VotePollInput }>('/polls/:id/vote', {

    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Params: { id: string }; Body: VotePollInput }>, reply: FastifyReply) => {
    try {
      const vote = await tweetService.votePoll(
        request.authenticatedUser!.userId,
        request.params.id,
        request.body
      );
      reply.send({
        message: 'Vote recorded successfully',
        vote,
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Failed to vote',
        message: error.message,
      });
    }
  });

  // Get poll
  fastify.get<{ Params: { id: string } }>('/polls/:id', {
    preHandler: [optionalAuth],
  }, async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      const poll = await tweetService.getPoll(request.params.id, request.authenticatedUser?.userId);
      reply.send({ poll });
    } catch (error: any) {
      reply.status(404).send({
        error: 'Poll not found',
        message: error.message,
      });
    }
  });
}
