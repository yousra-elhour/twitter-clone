import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Repeat2, Share, MoreHorizontal, Trash2 } from 'lucide-react';
import { Tweet } from '../types';
import { useAuthStore } from '../store/authStore';
import { useLikeTweet, useUnlikeTweet, useRetweetTweet, useUndoRetweet, useDeleteTweet } from '../hooks/useTweets';
import { formatDistanceToNow } from 'date-fns';

interface TweetCardProps {
  tweet: Tweet;
  showActions?: boolean;
}

const TweetCard: React.FC<TweetCardProps> = ({ tweet, showActions = true }) => {
  const { user: currentUser } = useAuthStore();
  const [showMenu, setShowMenu] = useState(false);

  const likeMutation = useLikeTweet();
  const unlikeMutation = useUnlikeTweet();
  const retweetMutation = useRetweetTweet();
  const undoRetweetMutation = useUndoRetweet();
  const deleteMutation = useDeleteTweet();

  const isOwnTweet = currentUser?.id === tweet.author.id;

  const handleLike = () => {
    if (tweet.isLiked) {
      unlikeMutation.mutate(tweet.id);
    } else {
      likeMutation.mutate(tweet.id);
    }
  };

  const handleRetweet = () => {
    if (tweet.isRetweeted) {
      undoRetweetMutation.mutate(tweet.id);
    } else {
      retweetMutation.mutate({ tweetId: tweet.id });
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this tweet?')) {
      deleteMutation.mutate(tweet.id);
    }
    setShowMenu(false);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <article className="p-4 border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-950 transition-colors">
      <div className="flex space-x-3">
        {/* Avatar */}
        <Link to={`/profile/${tweet.author.username}`}>
          <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex-shrink-0 flex items-center justify-center">
            {tweet.author.avatar ? (
              <img 
                src={tweet.author.avatar} 
                alt={tweet.author.displayName}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span className="text-white font-semibold">
                {tweet.author.displayName.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
        </Link>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Link 
                to={`/profile/${tweet.author.username}`}
                className="font-semibold text-gray-900 dark:text-white hover:underline"
              >
                {tweet.author.displayName}
                {tweet.author.isVerified && (
                  <span className="ml-1 text-blue-500">✓</span>
                )}
              </Link>
              <span className="text-gray-500">@{tweet.author.username}</span>
              <span className="text-gray-500">·</span>
              <span className="text-gray-500 text-sm">
                {formatDistanceToNow(new Date(tweet.createdAt), { addSuffix: true })}
              </span>
            </div>

            {/* Menu */}
            {isOwnTweet && (
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors"
                >
                  <MoreHorizontal className="h-4 w-4 text-gray-500" />
                </button>
                
                {showMenu && (
                  <div className="absolute right-0 mt-1 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
                    <button
                      onClick={handleDelete}
                      className="w-full flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Delete tweet</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Tweet Content */}
          <div className="mt-2">
            <p className="text-gray-900 dark:text-white whitespace-pre-wrap">
              {tweet.content}
            </p>

            {/* Images */}
            {tweet.images && tweet.images.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl overflow-hidden">
                {tweet.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt="Tweet image"
                    className="w-full h-64 object-cover"
                  />
                ))}
              </div>
            )}

            {/* Videos */}
            {tweet.videos && tweet.videos.length > 0 && (
              <div className="mt-3">
                {tweet.videos.map((video, index) => (
                  <video
                    key={index}
                    src={video}
                    controls
                    className="w-full max-h-96 rounded-2xl"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          {showActions && (
            <div className="flex items-center justify-between mt-4 max-w-md">
              {/* Comment */}
              <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors group">
                <div className="p-2 rounded-full group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                  <MessageCircle className="h-5 w-5" />
                </div>
                {tweet.commentsCount > 0 && (
                  <span className="text-sm">{formatNumber(tweet.commentsCount)}</span>
                )}
              </button>

              {/* Retweet */}
              <button
                onClick={handleRetweet}
                disabled={retweetMutation.isPending || undoRetweetMutation.isPending}
                className={`flex items-center space-x-2 transition-colors group ${
                  tweet.isRetweeted
                    ? 'text-green-500'
                    : 'text-gray-500 hover:text-green-500'
                }`}
              >
                <div className="p-2 rounded-full group-hover:bg-green-50 dark:group-hover:bg-green-900/20 transition-colors">
                  <Repeat2 className="h-5 w-5" />
                </div>
                {tweet.retweetsCount > 0 && (
                  <span className="text-sm">{formatNumber(tweet.retweetsCount)}</span>
                )}
              </button>

              {/* Like */}
              <button
                onClick={handleLike}
                disabled={likeMutation.isPending || unlikeMutation.isPending}
                className={`flex items-center space-x-2 transition-colors group ${
                  tweet.isLiked
                    ? 'text-red-500'
                    : 'text-gray-500 hover:text-red-500'
                }`}
              >
                <div className="p-2 rounded-full group-hover:bg-red-50 dark:group-hover:bg-red-900/20 transition-colors">
                  <Heart className={`h-5 w-5 ${tweet.isLiked ? 'fill-current' : ''}`} />
                </div>
                {tweet.likesCount > 0 && (
                  <span className="text-sm">{formatNumber(tweet.likesCount)}</span>
                )}
              </button>

              {/* Share */}
              <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors group">
                <div className="p-2 rounded-full group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                  <Share className="h-5 w-5" />
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close menu */}
      {showMenu && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setShowMenu(false)}
        />
      )}
    </article>
  );
};

export default TweetCard;
