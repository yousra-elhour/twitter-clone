import { useState } from 'react';
import { Twitter, Home, Search, Bell, Mail, Bookmark, User, Settings, LogOut, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useLogout } from '../hooks/useAuth';
import { useFeed } from '../hooks/useTweets';
import TweetComposer from '../components/TweetComposer';
import TweetCard from '../components/TweetCard';

const HomePage = () => {
  const { user } = useAuthStore();
  const logoutMutation = useLogout();
  
  const {
    data: feedData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
    refetch,
  } = useFeed({ type: 'latest' });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      <div className="max-w-7xl mx-auto flex">
        {/* Left Sidebar */}
        <div className="w-64 fixed h-full p-4 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
          <div className="space-y-8">
            {/* Logo */}
            <div className="flex items-center space-x-2 p-2">
              <Twitter className="h-8 w-8 text-twitter-500" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                TwitterClone
              </span>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              <Link
                to="/home"
                className="flex items-center space-x-3 p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors group"
              >
                <Home className="h-6 w-6 text-gray-700 dark:text-gray-300 group-hover:text-twitter-500" />
                <span className="text-xl text-gray-900 dark:text-white group-hover:text-twitter-500">Home</span>
              </Link>

              <button className="flex items-center space-x-3 p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors group w-full">
                <Search className="h-6 w-6 text-gray-700 dark:text-gray-300 group-hover:text-twitter-500" />
                <span className="text-xl text-gray-900 dark:text-white group-hover:text-twitter-500">Explore</span>
              </button>

              <button className="flex items-center space-x-3 p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors group w-full">
                <Bell className="h-6 w-6 text-gray-700 dark:text-gray-300 group-hover:text-twitter-500" />
                <span className="text-xl text-gray-900 dark:text-white group-hover:text-twitter-500">Notifications</span>
              </button>

              <button className="flex items-center space-x-3 p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors group w-full">
                <Mail className="h-6 w-6 text-gray-700 dark:text-gray-300 group-hover:text-twitter-500" />
                <span className="text-xl text-gray-900 dark:text-white group-hover:text-twitter-500">Messages</span>
              </button>

              <button className="flex items-center space-x-3 p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors group w-full">
                <Bookmark className="h-6 w-6 text-gray-700 dark:text-gray-300 group-hover:text-twitter-500" />
                <span className="text-xl text-gray-900 dark:text-white group-hover:text-twitter-500">Bookmarks</span>
              </button>

              <Link
                to="/profile"
                className="flex items-center space-x-3 p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors group"
              >
                <User className="h-6 w-6 text-gray-700 dark:text-gray-300 group-hover:text-twitter-500" />
                <span className="text-xl text-gray-900 dark:text-white group-hover:text-twitter-500">Profile</span>
              </Link>

              <button className="flex items-center space-x-3 p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors group w-full">
                <Settings className="h-6 w-6 text-gray-700 dark:text-gray-300 group-hover:text-twitter-500" />
                <span className="text-xl text-gray-900 dark:text-white group-hover:text-twitter-500">Settings</span>
              </button>
            </nav>

            {/* Tweet Button */}
            <button className="w-full bg-twitter-500 text-white py-3 px-6 rounded-full font-semibold text-lg hover:bg-twitter-600 transition-colors">
              Tweet
            </button>

            {/* User Menu */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center justify-between p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">
                      {user?.displayName}
                    </p>
                    <p className="text-gray-500 text-sm">@{user?.username}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="ml-64 flex-1 min-h-screen border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
          <div className="sticky top-0 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 p-4">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Home</h1>
          </div>

          {/* Tweet Composer */}
          <TweetComposer />

          {/* Feed */}
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {feedData?.pages.map((page, pageIndex) => (
              <div key={pageIndex}>
                {page.tweets.map((tweet) => (
                  <TweetCard key={tweet.id} tweet={tweet} />
                ))}
              </div>
            ))}

            {/* Loading */}
            {isFetchingNextPage && (
              <div className="p-8 text-center">
                <Loader2 className="h-8 w-8 animate-spin mx-auto text-twitter-500" />
              </div>
            )}

            {/* Load More */}
            {hasNextPage && !isFetchingNextPage && (
              <div className="p-4 text-center">
                <button
                  onClick={() => fetchNextPage()}
                  className="px-6 py-2 bg-twitter-500 text-white rounded-full hover:bg-twitter-600 transition-colors"
                >
                  Load more tweets
                </button>
              </div>
            )}

            {/* Empty State */}
            {feedData?.pages[0]?.tweets.length === 0 && !isLoading && (
              <div className="p-8 text-center text-gray-500">
                <Twitter className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Your feed is empty. Start following people to see their tweets!</p>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="p-8 text-center text-red-500">
                <p>Failed to load tweets. Please try again.</p>
                <button
                  onClick={() => refetch()}
                  className="mt-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Retry
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 p-4 space-y-4">
          {/* Search */}
          <div className="bg-gray-100 dark:bg-gray-900 rounded-full p-3">
            <div className="flex items-center space-x-3">
              <Search className="h-5 w-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search Twitter"
                className="bg-transparent flex-1 outline-none text-gray-900 dark:text-white placeholder-gray-500"
              />
            </div>
          </div>

          {/* What's happening */}
          <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl p-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">What's happening</h2>
            <div className="space-y-3">
              <div className="hover:bg-gray-200 dark:hover:bg-gray-800 p-2 rounded-lg cursor-pointer transition-colors">
                <p className="text-sm text-gray-500">Trending in Technology</p>
                <p className="font-semibold text-gray-900 dark:text-white">React 18</p>
                <p className="text-sm text-gray-500">42.1K Tweets</p>
              </div>
              <div className="hover:bg-gray-200 dark:hover:bg-gray-800 p-2 rounded-lg cursor-pointer transition-colors">
                <p className="text-sm text-gray-500">Trending</p>
                <p className="font-semibold text-gray-900 dark:text-white">#WebDev</p>
                <p className="text-sm text-gray-500">25.3K Tweets</p>
              </div>
            </div>
          </div>

          {/* Who to follow */}
          <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl p-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Who to follow</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">John Doe</p>
                    <p className="text-gray-500 text-sm">@johndoe</p>
                  </div>
                </div>
                <button className="bg-gray-900 dark:bg-white text-white dark:text-black px-4 py-1 rounded-full font-semibold text-sm hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
                  Follow
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
