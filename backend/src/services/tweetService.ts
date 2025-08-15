import { PrismaClient } from '@prisma/client';
import { CreateTweetInput, CreateCommentInput, CreatePollInput, VotePollInput } from '../schemas/tweet.js';

const prisma = new PrismaClient();

export class TweetService {
  async createTweet(userId: string, input: CreateTweetInput) {
    let pollId = null;

    // Create poll if provided
    if (input.poll) {
      const poll = await prisma.poll.create({
        data: {
          question: input.content, // Use tweet content as poll question
          options: input.poll.options,
          authorId: userId,
          expiresAt: input.poll.expiresAt ? new Date(input.poll.expiresAt) : null,
        },
      });
      pollId = poll.id;
    }

    const tweet = await prisma.tweet.create({
      data: {
        content: input.content,
        authorId: userId,
        pollId,
        images: input.images || [],
        videos: input.videos || [],
        isPrivate: input.isPrivate || false,
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            isVerified: true,
          },
        },
        poll: {
          include: {
            votes: true,
          },
        },
        _count: {
          select: {
            likes: true,
            retweets: true,
            comments: true,
          },
        },
      },
    });

    return {
      ...tweet,
      likesCount: tweet._count.likes,
      retweetsCount: tweet._count.retweets,
      commentsCount: tweet._count.comments,
      isLiked: false,
      isRetweeted: false,
    };
  }

  async getTweet(tweetId: string, currentUserId?: string) {
    const tweet = await prisma.tweet.findUnique({
      where: { id: tweetId },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            isVerified: true,
          },
        },
        likes: currentUserId ? {
          where: { userId: currentUserId },
          select: { id: true },
        } : false,
        retweets: currentUserId ? {
          where: { userId: currentUserId },
          select: { id: true },
        } : false,
        _count: {
          select: {
            likes: true,
            retweets: true,
            comments: true,
          },
        },
      },
    });

    if (!tweet) {
      throw new Error('Tweet not found');
    }

    return {
      ...tweet,
      likesCount: tweet._count.likes,
      retweetsCount: tweet._count.retweets,
      commentsCount: tweet._count.comments,
      isLiked: currentUserId ? tweet.likes.length > 0 : false,
      isRetweeted: currentUserId ? tweet.retweets.length > 0 : false,
    };
  }

  async getFeed(userId: string, page: number = 1, limit: number = 20, type: string = 'latest') {
    const skip = (page - 1) * limit;

    let whereClause: any = {
      isPrivate: false,
    };

    if (type === 'following') {
      // Get tweets from users that the current user follows
      const followingUsers = await prisma.follow.findMany({
        where: { followerId: userId },
        select: { followingId: true },
      });

      const followingIds = followingUsers.map(f => f.followingId);
      followingIds.push(userId); // Include own tweets

      whereClause.authorId = {
        in: followingIds,
      };
    }

    const tweets = await prisma.tweet.findMany({
      where: whereClause,
      include: {
        author: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            isVerified: true,
          },
        },
        poll: {
          include: {
            votes: true,
          },
        },
        likes: {
          where: { userId },
          select: { id: true },
        },
        retweets: {
          where: { userId },
          select: { id: true },
        },
        _count: {
          select: {
            likes: true,
            retweets: true,
            comments: true,
          },
        },
      },
      orderBy: type === 'trending' 
        ? [{ likesCount: 'desc' }, { createdAt: 'desc' }]
        : { createdAt: 'desc' },
      skip,
      take: limit,
    });

    return tweets.map(tweet => ({
      ...tweet,
      likesCount: tweet._count.likes,
      retweetsCount: tweet._count.retweets,
      commentsCount: tweet._count.comments,
      isLiked: tweet.likes.length > 0,
      isRetweeted: tweet.retweets.length > 0,
    }));
  }

  async likeTweet(userId: string, tweetId: string) {
    // Check if already liked
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_tweetId: {
          userId,
          tweetId,
        },
      },
    });

    if (existingLike) {
      throw new Error('Tweet already liked');
    }

    // Create like and update counter
    await prisma.$transaction([
      prisma.like.create({
        data: {
          userId,
          tweetId,
        },
      }),
      prisma.tweet.update({
        where: { id: tweetId },
        data: {
          likesCount: {
            increment: 1,
          },
        },
      }),
    ]);

    // Emit real-time event
    const io = (global as any).io;
    if (io) {
      io.emit('tweet-liked', { tweetId, userId });
    }

    return true;
  }

  async unlikeTweet(userId: string, tweetId: string) {
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_tweetId: {
          userId,
          tweetId,
        },
      },
    });

    if (!existingLike) {
      throw new Error('Tweet not liked');
    }

    await prisma.$transaction([
      prisma.like.delete({
        where: {
          userId_tweetId: {
            userId,
            tweetId,
          },
        },
      }),
      prisma.tweet.update({
        where: { id: tweetId },
        data: {
          likesCount: {
            decrement: 1,
          },
        },
      }),
    ]);

    // Emit real-time event
    const io = (global as any).io;
    if (io) {
      io.emit('tweet-unliked', { tweetId, userId });
    }

    return true;
  }

  async retweetTweet(userId: string, tweetId: string, comment?: string) {
    const existingRetweet = await prisma.retweet.findUnique({
      where: {
        userId_tweetId: {
          userId,
          tweetId,
        },
      },
    });

    if (existingRetweet) {
      throw new Error('Tweet already retweeted');
    }

    await prisma.$transaction([
      prisma.retweet.create({
        data: {
          userId,
          tweetId,
          comment,
        },
      }),
      prisma.tweet.update({
        where: { id: tweetId },
        data: {
          retweetsCount: {
            increment: 1,
          },
        },
      }),
    ]);

    // Emit real-time event
    const io = (global as any).io;
    if (io) {
      io.emit('tweet-retweeted', { tweetId, userId, comment });
    }

    return true;
  }

  async undoRetweet(userId: string, tweetId: string) {
    const existingRetweet = await prisma.retweet.findUnique({
      where: {
        userId_tweetId: {
          userId,
          tweetId,
        },
      },
    });

    if (!existingRetweet) {
      throw new Error('Tweet not retweeted');
    }

    await prisma.$transaction([
      prisma.retweet.delete({
        where: {
          userId_tweetId: {
            userId,
            tweetId,
          },
        },
      }),
      prisma.tweet.update({
        where: { id: tweetId },
        data: {
          retweetsCount: {
            decrement: 1,
          },
        },
      }),
    ]);

    return true;
  }

  async createComment(userId: string, tweetId: string, input: CreateCommentInput) {
    const comment = await prisma.$transaction(async (tx) => {
      const newComment = await tx.comment.create({
        data: {
          content: input.content,
          authorId: userId,
          tweetId,
        },
        include: {
          author: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar: true,
              isVerified: true,
            },
          },
        },
      });

      await tx.tweet.update({
        where: { id: tweetId },
        data: {
          commentsCount: {
            increment: 1,
          },
        },
      });

      return newComment;
    });

    // Emit real-time event
    const io = (global as any).io;
    if (io) {
      io.emit('tweet-commented', { tweetId, comment });
    }

    return comment;
  }

  async getTweetComments(tweetId: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const comments = await prisma.comment.findMany({
      where: { tweetId },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            isVerified: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    });

    return comments;
  }

  async deleteTweet(userId: string, tweetId: string) {
    const tweet = await prisma.tweet.findUnique({
      where: { id: tweetId },
    });

    if (!tweet) {
      throw new Error('Tweet not found');
    }

    if (tweet.authorId !== userId) {
      throw new Error('Not authorized to delete this tweet');
    }

    await prisma.tweet.delete({
      where: { id: tweetId },
    });

    return true;
  }

  async createPoll(userId: string, input: CreatePollInput) {
    const poll = await prisma.poll.create({
      data: {
        question: input.question,
        options: input.options,
        authorId: userId,
        expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            isVerified: true,
          },
        },
        votes: {
          include: {
            user: {
              select: {
                id: true,
                username: true,
                displayName: true,
              },
            },
          },
        },
      },
    });

    return {
      ...poll,
      totalVotes: poll.votes.length,
    };
  }

  async votePoll(userId: string, pollId: string, input: VotePollInput) {
    const poll = await prisma.poll.findUnique({
      where: { id: pollId },
    });

    if (!poll) {
      throw new Error('Poll not found');
    }

    if (poll.expiresAt && poll.expiresAt < new Date()) {
      throw new Error('Poll has expired');
    }

    if (input.optionId < 0 || input.optionId >= poll.options.length) {
      throw new Error('Invalid option selected');
    }

    const existingVote = await prisma.pollVote.findUnique({
      where: {
        pollId_userId: {
          pollId,
          userId,
        },
      },
    });

    if (existingVote) {
      throw new Error('Already voted on this poll');
    }

    const vote = await prisma.pollVote.create({
      data: {
        pollId,
        userId,
        optionId: input.optionId,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            displayName: true,
          },
        },
      },
    });

    return vote;
  }

  async getPoll(pollId: string, currentUserId?: string) {
    const poll = await prisma.poll.findUnique({
      where: { id: pollId },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            isVerified: true,
          },
        },
        votes: {
          include: {
            user: {
              select: {
                id: true,
                username: true,
                displayName: true,
              },
            },
          },
        },
      },
    });

    if (!poll) {
      throw new Error('Poll not found');
    }

    const userVote = currentUserId 
      ? poll.votes.find(vote => vote.userId === currentUserId)
      : null;

    return {
      ...poll,
      totalVotes: poll.votes.length,
      userVote,
    };
  }
}
