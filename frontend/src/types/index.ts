export type User = {
  id: string;
  email: string;
  username: string;
  displayName: string;
  bio?: string;
  avatar?: string;
  banner?: string;
  location?: string;
  website?: string;
  isVerified: boolean;
  isPrivate: boolean;
  createdAt: string;
  _count: {
    followers: number;
    following: number;
    tweets: number;
  };
};

export interface Tweet {
  id: string;
  content: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  images: string[];
  videos: string[];
  likesCount: number;
  retweetsCount: number;
  commentsCount: number;
  isPrivate: boolean;
  author: User;
  likes?: Like[];
  retweets?: Retweet[];
  comments?: Comment[];
  isLiked?: boolean;
  isRetweeted?: boolean;
}

export interface Like {
  id: string;
  userId: string;
  tweetId: string;
  createdAt: string;
  user: User;
}

export interface Retweet {
  id: string;
  userId: string;
  tweetId: string;
  comment?: string;
  createdAt: string;
  user: User;
}

export interface Comment {
  id: string;
  content: string;
  authorId: string;
  tweetId: string;
  createdAt: string;
  updatedAt: string;
  author: User;
}

export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: string;
  follower: User;
  following: User;
}

export interface Poll {
  id: string;
  question: string;
  options: string[];
  authorId: string;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
  author: User;
  votes: PollVote[];
  totalVotes: number;
  userVote?: PollVote;
}

export interface PollVote {
  id: string;
  pollId: string;
  userId: string;
  optionId: number;
  createdAt: string;
  user: User;
}

export interface Notification {
  id: string;
  type: 'LIKE' | 'RETWEET' | 'COMMENT' | 'FOLLOW' | 'MENTION';
  senderId?: string;
  receiverId: string;
  entityId?: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  sender?: User;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface ApiError {
  error: string;
  message: string;
}

export interface FeedParams {
  page?: number;
  limit?: number;
  type?: 'following' | 'trending' | 'latest';
}
