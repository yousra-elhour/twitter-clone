import { Link } from 'react-router-dom';
import { Twitter } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center space-x-2">
            <Twitter className="h-8 w-8 text-twitter-500" />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              TwitterClone
            </span>
          </div>
          <div className="space-x-4">
            <Link
              to="/login"
              className="px-4 py-2 text-twitter-500 hover:text-twitter-600 font-medium transition-colors"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-6 py-2 bg-twitter-500 text-white rounded-full hover:bg-twitter-600 font-medium transition-colors"
            >
              Sign up
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Connect and share with the world
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Join millions of people sharing their thoughts, following topics they care about, 
                and connecting with others in real-time conversations.
              </p>
              
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Key Features:
                </h2>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-twitter-500 rounded-full"></div>
                    <span>Share tweets with text, images, and videos</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-twitter-500 rounded-full"></div>
                    <span>Create and participate in polls</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-twitter-500 rounded-full"></div>
                    <span>Real-time feed updates and notifications</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-twitter-500 rounded-full"></div>
                    <span>Follow users and build your network</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-twitter-500 rounded-full"></div>
                    <span>Search and discover new content</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4">
                <Link
                  to="/register"
                  className="inline-block px-8 py-4 bg-twitter-500 text-white text-lg font-semibold rounded-full hover:bg-twitter-600 transition-colors shadow-lg hover:shadow-xl"
                >
                  Get Started Today
                </Link>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="relative">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
                <div className="space-y-6">
                  {/* Mock Tweet */}
                  <div className="flex space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-semibold text-gray-900 dark:text-white">John Doe</span>
                        <span className="text-gray-500">@johndoe</span>
                        <span className="text-gray-500">·</span>
                        <span className="text-gray-500">2h</span>
                      </div>
                      <p className="text-gray-900 dark:text-white mb-4">
                        Just joined this amazing platform! Excited to connect with everyone 🚀
                      </p>
                      <div className="flex space-x-6 text-gray-500">
                        <button className="hover:text-red-500 transition-colors">♥ 12</button>
                        <button className="hover:text-green-500 transition-colors">↻ 3</button>
                        <button className="hover:text-blue-500 transition-colors">💬 5</button>
                      </div>
                    </div>
                  </div>

                  <hr className="border-gray-200 dark:border-gray-700" />

                  {/* Mock Tweet 2 */}
                  <div className="flex space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-semibold text-gray-900 dark:text-white">Tech News</span>
                        <span className="text-gray-500">@technews</span>
                        <span className="text-gray-500">·</span>
                        <span className="text-gray-500">4h</span>
                      </div>
                      <p className="text-gray-900 dark:text-white mb-4">
                        What's your favorite programming language? 🤔
                      </p>
                      
                      {/* Mock Poll */}
                      <div className="space-y-2 mb-4">
                        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 relative overflow-hidden">
                          <div className="absolute inset-0 bg-blue-500 opacity-20" style={{ width: '45%' }}></div>
                          <span className="relative text-gray-900 dark:text-white">JavaScript</span>
                          <span className="relative float-right text-gray-600 dark:text-gray-400">45%</span>
                        </div>
                        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 relative overflow-hidden">
                          <div className="absolute inset-0 bg-blue-500 opacity-20" style={{ width: '30%' }}></div>
                          <span className="relative text-gray-900 dark:text-white">Python</span>
                          <span className="relative float-right text-gray-600 dark:text-gray-400">30%</span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-6 text-gray-500">
                        <button className="hover:text-red-500 transition-colors">♥ 28</button>
                        <button className="hover:text-green-500 transition-colors">↻ 15</button>
                        <button className="hover:text-blue-500 transition-colors">💬 42</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
