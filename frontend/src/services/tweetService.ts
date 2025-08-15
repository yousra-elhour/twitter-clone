import { apiService } from './api';
import { Tweet, Poll, Comment, FeedParams } from '../types';

export interface CreateTweetData {
  content: string;
  images?: string[];
  videos?: string[];
  isPrivate?: boolean;
}

export interface CreateCommentData {
  content: string;
}

export interface CreatePollData {
  question: string;
  options: string[];
  expiresAt?: string;
}

export interface VotePollData {
  optionId: number;
}

class TweetService {
  async createTweet(data: CreateTweetData): Promise<{ message: string; tweet: Tweet }> {
    return apiService.post<{ message: string; tweet: Tweet }>('/api/tweets', data);
  }

  async getFeed(params?: FeedParams): Promise<{ tweets: Tweet[]; pagination: any }> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.type) searchParams.append('type', params.type);

    const queryString = searchParams.toString();
    const endpoint = `/api/tweets/feed${queryString ? `?${queryString}` : ''}`;
    
    return apiService.get<{ tweets: Tweet[]; pagination: any }>(endpoint);
  }

  async getTweet(tweetId: string): Promise<{ tweet: Tweet }> {
    return apiService.get<{ tweet: Tweet }>(`/api/tweets/${tweetId}`);
  }

  async deleteTweet(tweetId: string): Promise<{ message: string }> {
    return apiService.delete<{ message: string }>(`/api/tweets/${tweetId}`);
  }

  async likeTweet(tweetId: string): Promise<{ message: string }> {
    return apiService.post<{ message: string }>(`/api/tweets/${tweetId}/like`);
  }

  async unlikeTweet(tweetId: string): Promise<{ message: string }> {
    return apiService.delete<{ message: string }>(`/api/tweets/${tweetId}/like`);
  }

  async retweetTweet(tweetId: string, comment?: string): Promise<{ message: string }> {
    return apiService.post<{ message: string }>(`/api/tweets/${tweetId}/retweet`, { comment });
  }

  async undoRetweet(tweetId: string): Promise<{ message: string }> {
    return apiService.delete<{ message: string }>(`/api/tweets/${tweetId}/retweet`);
  }

  async createComment(tweetId: string, data: CreateCommentData): Promise<{ message: string; comment: Comment }> {
    return apiService.post<{ message: string; comment: Comment }>(`/api/tweets/${tweetId}/comments`, data);
  }

  async getTweetComments(tweetId: string, page?: number, limit?: number): Promise<{ comments: Comment[]; pagination: any }> {
    const searchParams = new URLSearchParams();
    if (page) searchParams.append('page', page.toString());
    if (limit) searchParams.append('limit', limit.toString());

    const queryString = searchParams.toString();
    const endpoint = `/api/tweets/${tweetId}/comments${queryString ? `?${queryString}` : ''}`;
    
    return apiService.get<{ comments: Comment[]; pagination: any }>(endpoint);
  }

  async createPoll(data: CreatePollData): Promise<{ message: string; poll: Poll }> {
    return apiService.post<{ message: string; poll: Poll }>('/api/polls', data);
  }

  async votePoll(pollId: string, data: VotePollData): Promise<{ message: string; vote: any }> {
    return apiService.post<{ message: string; vote: any }>(`/api/polls/${pollId}/vote`, data);
  }

  async getPoll(pollId: string): Promise<{ poll: Poll }> {
    return apiService.get<{ poll: Poll }>(`/api/polls/${pollId}`);
  }
}

export const tweetService = new TweetService();
