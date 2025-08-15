import { useAuthStore } from '../store/authStore';
import { Calendar, MapPin, Link as LinkIcon, ArrowLeft, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const { user } = useAuthStore();

  if (!user) return null;

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 p-4">
          <div className="flex items-center space-x-4">
            <Link to="/home" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-full transition-colors">
              <ArrowLeft className="h-5 w-5 text-gray-900 dark:text-white" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">{user.displayName}</h1>
              <p className="text-sm text-gray-500">{user._count.tweets} Tweets</p>
            </div>
          </div>
        </div>

        {/* Profile Header */}
        <div className="relative">
          {/* Banner */}
          <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500"></div>
          
          {/* Profile Info */}
          <div className="px-4 pb-4">
            {/* Avatar */}
            <div className="relative -mt-16 mb-4">
              <div className="w-32 h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full border-4 border-white dark:border-black"></div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end mb-4">
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                <Settings className="h-4 w-4" />
                <span className="font-semibold text-gray-900 dark:text-white">Edit profile</span>
              </button>
            </div>

            {/* User Info */}
            <div className="space-y-3">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.displayName}</h1>
                <p className="text-gray-500">@{user.username}</p>
              </div>

              {user.bio && (
                <p className="text-gray-900 dark:text-white">{user.bio}</p>
              )}

              <div className="flex flex-wrap items-center gap-4 text-gray-500">
                {user.location && (
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{user.location}</span>
                  </div>
                )}
                {user.website && (
                  <div className="flex items-center space-x-1">
                    <LinkIcon className="h-4 w-4" />
                    <a href={user.website} target="_blank" rel="noopener noreferrer" className="text-twitter-500 hover:underline">
                      {user.website}
                    </a>
                  </div>
                )}
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                </div>
              </div>

              {/* Following/Followers */}
              <div className="flex space-x-6">
                <button className="hover:underline">
                  <span className="font-bold text-gray-900 dark:text-white">{user._count.following}</span>
                  <span className="text-gray-500 ml-1">Following</span>
                </button>
                <button className="hover:underline">
                  <span className="font-bold text-gray-900 dark:text-white">{user._count.followers}</span>
                  <span className="text-gray-500 ml-1">Followers</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-800">
          <nav className="flex">
            <button className="flex-1 px-4 py-4 text-center font-semibold text-gray-900 dark:text-white border-b-2 border-twitter-500">
              Tweets
            </button>
            <button className="flex-1 px-4 py-4 text-center font-semibold text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
              Tweets & replies
            </button>
            <button className="flex-1 px-4 py-4 text-center font-semibold text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
              Media
            </button>
            <button className="flex-1 px-4 py-4 text-center font-semibold text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
              Likes
            </button>
          </nav>
        </div>

        {/* Tweets */}
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {user._count.tweets === 0 ? (
            <div className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No Tweets yet</h3>
              <p className="text-gray-500 mb-4">When you post a Tweet, it will show up here.</p>
              <Link
                to="/home"
                className="inline-block bg-twitter-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-twitter-600 transition-colors"
              >
                Tweet now
              </Link>
            </div>
          ) : (
            <div className="p-4">
              <p className="text-center text-gray-500">Your tweets will appear here...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
