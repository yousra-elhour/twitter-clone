import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { tweetService, CreateTweetData, CreateCommentData, CreatePollData, VotePollData } from '../services/tweetService';
import { FeedParams } from '../types';

export const useCreateTweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTweetData) => tweetService.createTweet(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['user-tweets'] });
    },
  });
};

export const useFeed = (params?: FeedParams) => {
  return useInfiniteQuery({
    queryKey: ['feed', params?.type || 'latest'],
    queryFn: ({ pageParam = 1 }) => 
      tweetService.getFeed({ ...params, page: pageParam }),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.pagination.hasMore) {
        return pages.length + 1;
      }
      return undefined;
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};

export const useTweet = (tweetId: string) => {
  return useQuery({
    queryKey: ['tweet', tweetId],
    queryFn: () => tweetService.getTweet(tweetId),
    enabled: !!tweetId,
  });
};

export const useLikeTweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tweetId: string) => tweetService.likeTweet(tweetId),
    onSuccess: (_, tweetId) => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['tweet', tweetId] });
      queryClient.invalidateQueries({ queryKey: ['user-tweets'] });
    },
  });
};

export const useUnlikeTweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tweetId: string) => tweetService.unlikeTweet(tweetId),
    onSuccess: (_, tweetId) => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['tweet', tweetId] });
      queryClient.invalidateQueries({ queryKey: ['user-tweets'] });
    },
  });
};

export const useRetweetTweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ tweetId, comment }: { tweetId: string; comment?: string }) => 
      tweetService.retweetTweet(tweetId, comment),
    onSuccess: (_, { tweetId }) => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['tweet', tweetId] });
      queryClient.invalidateQueries({ queryKey: ['user-tweets'] });
    },
  });
};

export const useUndoRetweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tweetId: string) => tweetService.undoRetweet(tweetId),
    onSuccess: (_, tweetId) => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['tweet', tweetId] });
      queryClient.invalidateQueries({ queryKey: ['user-tweets'] });
    },
  });
};

export const useDeleteTweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tweetId: string) => tweetService.deleteTweet(tweetId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['user-tweets'] });
    },
  });
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ tweetId, data }: { tweetId: string; data: CreateCommentData }) => 
      tweetService.createComment(tweetId, data),
    onSuccess: (_, { tweetId }) => {
      queryClient.invalidateQueries({ queryKey: ['tweet', tweetId] });
      queryClient.invalidateQueries({ queryKey: ['tweet-comments', tweetId] });
      queryClient.invalidateQueries({ queryKey: ['feed'] });
    },
  });
};

export const useTweetComments = (tweetId: string) => {
  return useInfiniteQuery({
    queryKey: ['tweet-comments', tweetId],
    queryFn: ({ pageParam = 1 }) => 
      tweetService.getTweetComments(tweetId, pageParam),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.pagination.hasMore) {
        return pages.length + 1;
      }
      return undefined;
    },
    enabled: !!tweetId,
  });
};

export const useCreatePoll = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePollData) => tweetService.createPoll(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
    },
  });
};

export const useVotePoll = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ pollId, data }: { pollId: string; data: VotePollData }) => 
      tweetService.votePoll(pollId, data),
    onSuccess: (_, { pollId }) => {
      queryClient.invalidateQueries({ queryKey: ['poll', pollId] });
      queryClient.invalidateQueries({ queryKey: ['feed'] });
    },
  });
};

export const usePoll = (pollId: string) => {
  return useQuery({
    queryKey: ['poll', pollId],
    queryFn: () => tweetService.getPoll(pollId),
    enabled: !!pollId,
  });
};
