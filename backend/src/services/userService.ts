import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class UserService {
  async getUserByUsername(username: string, currentUserId?: string) {
    const user = await prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        email: false, // Don't expose email to other users
        username: true,
        displayName: true,
        bio: true,
        avatar: true,
        banner: true,
        location: true,
        website: true,
        isVerified: true,
        isPrivate: true,
        createdAt: true,
        _count: {
          select: {
            followers: true,
            following: true,
            tweets: true,
          },
        },
      },
    });

    if (!user) {
      throw new Error('User not found');
    }

    let isFollowing = false;
    let isFollowedBy = false;

    if (currentUserId && currentUserId !== user.id) {
      const followRelation = await prisma.follow.findFirst({
        where: {
          followerId: currentUserId,
          followingId: user.id,
        },
      });
      isFollowing = !!followRelation;

      const reverseFollowRelation = await prisma.follow.findFirst({
        where: {
          followerId: user.id,
          followingId: currentUserId,
        },
      });
      isFollowedBy = !!reverseFollowRelation;
    }

    return {
      ...user,
      isFollowing,
      isFollowedBy,
    };
  }

  async followUser(followerId: string, followingId: string) {
    if (followerId === followingId) {
      throw new Error('Cannot follow yourself');
    }

    // Check if already following
    const existingFollow = await prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId,
          followingId,
        },
      },
    });

    if (existingFollow) {
      throw new Error('Already following this user');
    }

    // Check if target user exists
    const targetUser = await prisma.user.findUnique({
      where: { id: followingId },
    });

    if (!targetUser) {
      throw new Error('User not found');
    }

    await prisma.follow.create({
      data: {
        followerId,
        followingId,
      },
    });

    // Create notification
    await prisma.notification.create({
      data: {
        type: 'FOLLOW',
        senderId: followerId,
        receiverId: followingId,
        message: 'started following you',
      },
    });

    // Emit real-time event
    const io = (global as any).io;
    if (io) {
      io.to(`user-${followingId}`).emit('new-follower', {
        followerId,
        type: 'follow',
      });
    }

    return true;
  }

  async unfollowUser(followerId: string, followingId: string) {
    const existingFollow = await prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId,
          followingId,
        },
      },
    });

    if (!existingFollow) {
      throw new Error('Not following this user');
    }

    await prisma.follow.delete({
      where: {
        followerId_followingId: {
          followerId,
          followingId,
        },
      },
    });

    return true;
  }

  async getUserFollowers(userId: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const followers = await prisma.follow.findMany({
      where: { followingId: userId },
      include: {
        follower: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            bio: true,
            isVerified: true,
            _count: {
              select: {
                followers: true,
                following: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    });

    return followers.map(follow => follow.follower);
  }

  async getUserFollowing(userId: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const following = await prisma.follow.findMany({
      where: { followerId: userId },
      include: {
        following: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            bio: true,
            isVerified: true,
            _count: {
              select: {
                followers: true,
                following: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    });

    return following.map(follow => follow.following);
  }

  async searchUsers(query: string, currentUserId?: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const users = await prisma.user.findMany({
      where: {
        OR: [
          {
            username: {
              contains: query,
              mode: 'insensitive',
            },
          },
          {
            displayName: {
              contains: query,
              mode: 'insensitive',
            },
          },
        ],
      },
      select: {
        id: true,
        username: true,
        displayName: true,
        avatar: true,
        bio: true,
        isVerified: true,
        _count: {
          select: {
            followers: true,
            following: true,
            tweets: true,
          },
        },
      },
      skip,
      take: limit,
    });

    // Add following status if current user is provided
    if (currentUserId) {
      const userIds = users.map(user => user.id);
      const followingRelations = await prisma.follow.findMany({
        where: {
          followerId: currentUserId,
          followingId: {
            in: userIds,
          },
        },
        select: {
          followingId: true,
        },
      });

      const followingIds = new Set(followingRelations.map(rel => rel.followingId));

      return users.map(user => ({
        ...user,
        isFollowing: followingIds.has(user.id),
        isOwnProfile: user.id === currentUserId,
      }));
    }

    return users;
  }

  async getUserTweets(userId: string, currentUserId?: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const tweets = await prisma.tweet.findMany({
      where: {
        authorId: userId,
        isPrivate: false,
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
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    });

    return tweets.map(tweet => ({
      ...tweet,
      likesCount: tweet._count.likes,
      retweetsCount: tweet._count.retweets,
      commentsCount: tweet._count.comments,
      isLiked: currentUserId ? tweet.likes.length > 0 : false,
      isRetweeted: currentUserId ? tweet.retweets.length > 0 : false,
    }));
  }

  async getUserNotifications(userId: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const notifications = await prisma.notification.findMany({
      where: { receiverId: userId },
      include: {
        sender: {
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

    return notifications;
  }

  async markNotificationAsRead(userId: string, notificationId: string) {
    const notification = await prisma.notification.findUnique({
      where: { id: notificationId },
    });

    if (!notification) {
      throw new Error('Notification not found');
    }

    if (notification.receiverId !== userId) {
      throw new Error('Not authorized to mark this notification as read');
    }

    await prisma.notification.update({
      where: { id: notificationId },
      data: { isRead: true },
    });

    return true;
  }

  async markAllNotificationsAsRead(userId: string) {
    await prisma.notification.updateMany({
      where: {
        receiverId: userId,
        isRead: false,
      },
      data: {
        isRead: true,
      },
    });

    return true;
  }

  async getUnreadNotificationCount(userId: string) {
    const count = await prisma.notification.count({
      where: {
        receiverId: userId,
        isRead: false,
      },
    });

    return count;
  }

  async isFollowing(followerId: string, followingId: string) {
    const follow = await prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId,
          followingId,
        },
      },
    });

    return !!follow;
  }

  async updateProfile(userId: string, updateData: any) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Only update allowed fields
    const allowedFields = ['displayName', 'bio', 'location', 'website', 'avatar', 'banner'];
    const filteredData: any = {};

    for (const field of allowedFields) {
      if (updateData[field] !== undefined) {
        filteredData[field] = updateData[field];
      }
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: filteredData,
      select: {
        id: true,
        username: true,
        displayName: true,
        email: true,
        bio: true,
        location: true,
        website: true,
        avatar: true,
        banner: true,
        isVerified: true,
        createdAt: true,
        _count: {
          select: {
            followers: true,
            following: true,
            tweets: true,
          },
        },
      },
    });

    return updatedUser;
  }

  async getTrendingHashtags() {
    // This is a simplified implementation
    // In a real app, you would analyze tweet content for hashtags
    const tweets = await prisma.tweet.findMany({
      select: { content: true, createdAt: true },
      where: {
        createdAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Last 7 days
        },
      },
    });

    const hashtagCounts: { [key: string]: number } = {};
    const hashtagRegex = /#(\w+)/g;

    tweets.forEach((tweet) => {
      let match;
      while ((match = hashtagRegex.exec(tweet.content)) !== null) {
        const hashtag = match[1].toLowerCase();
        hashtagCounts[hashtag] = (hashtagCounts[hashtag] || 0) + 1;
      }
    });

    const trending = Object.entries(hashtagCounts)
      .map(([hashtag, count]) => ({
        hashtag,
        count,
        growth: Math.floor(Math.random() * 20) - 5, // Simulated growth
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    return trending;
  }

  async searchAll(query: string, type: string, currentUserId?: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    if (query.startsWith('#')) {
      // Search hashtags
      const hashtag = query.slice(1).toLowerCase();
      const tweets = await prisma.tweet.findMany({
        where: {
          content: {
            contains: `#${hashtag}`,
            mode: 'insensitive',
          },
        },
        take: limit,
        skip,
      });

      return tweets.map(tweet => ({
        type: 'hashtag',
        hashtag,
        count: tweets.length,
      }));
    }

    // Search users and tweets
    const users = await prisma.user.findMany({
      where: {
        OR: [
          { username: { contains: query, mode: 'insensitive' } },
          { displayName: { contains: query, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        username: true,
        displayName: true,
        avatar: true,
        isVerified: true,
      },
      take: limit,
      skip,
    });

    return users.map(user => ({
      type: 'user',
      ...user,
    }));
  }

  async getUserBookmarks(userId: string) {
    const bookmarks = await prisma.bookmark.findMany({
      where: { userId },
      include: {
        tweet: {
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
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return bookmarks;
  }

  async addBookmark(userId: string, tweetId: string) {
    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        userId_tweetId: {
          userId,
          tweetId,
        },
      },
    });

    if (existingBookmark) {
      throw new Error('Tweet already bookmarked');
    }

    await prisma.bookmark.create({
      data: {
        userId,
        tweetId,
      },
    });

    return true;
  }

  async removeBookmark(userId: string, tweetId: string) {
    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        userId_tweetId: {
          userId,
          tweetId,
        },
      },
    });

    if (!existingBookmark) {
      throw new Error('Tweet not bookmarked');
    }

    await prisma.bookmark.delete({
      where: {
        userId_tweetId: {
          userId,
          tweetId,
        },
      },
    });

    return true;
  }
}
