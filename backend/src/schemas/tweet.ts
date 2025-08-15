import { z } from 'zod';

export const createTweetSchema = z.object({
  content: z
    .string()
    .min(1, 'Tweet content is required')
    .max(280, 'Tweet must be less than 280 characters'),
  images: z.array(z.string().url()).max(4, 'Maximum 4 images allowed').optional(),
  videos: z.array(z.string().url()).max(1, 'Maximum 1 video allowed').optional(),
  isPrivate: z.boolean().optional().default(false),
  poll: z.object({
    options: z
      .array(z.string().min(1, 'Option cannot be empty').max(60, 'Option must be less than 60 characters'))
      .min(2, 'Poll must have at least 2 options')
      .max(4, 'Poll can have maximum 4 options'),
    expiresAt: z.string().datetime().optional(),
  }).optional(),
});

export const updateTweetSchema = z.object({
  content: z
    .string()
    .min(1, 'Tweet content is required')
    .max(280, 'Tweet must be less than 280 characters')
    .optional(),
});

export const createCommentSchema = z.object({
  content: z
    .string()
    .min(1, 'Comment content is required')
    .max(280, 'Comment must be less than 280 characters'),
});

export const createPollSchema = z.object({
  question: z
    .string()
    .min(1, 'Poll question is required')
    .max(280, 'Poll question must be less than 280 characters'),
  options: z
    .array(z.string().min(1, 'Option cannot be empty').max(60, 'Option must be less than 60 characters'))
    .min(2, 'Poll must have at least 2 options')
    .max(4, 'Poll can have maximum 4 options'),
  expiresAt: z.string().datetime().optional(),
});

export const votePollSchema = z.object({
  optionId: z.number().int().min(0, 'Invalid option selected'),
});

export const getFeedSchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional().default(1),
  limit: z.string().regex(/^\d+$/).transform(Number).optional().default(20),
  type: z.enum(['following', 'trending', 'latest']).optional().default('latest'),
});

export type CreateTweetInput = z.infer<typeof createTweetSchema>;
export type UpdateTweetInput = z.infer<typeof updateTweetSchema>;
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type CreatePollInput = z.infer<typeof createPollSchema>;
export type VotePollInput = z.infer<typeof votePollSchema>;
export type GetFeedInput = z.infer<typeof getFeedSchema>;
