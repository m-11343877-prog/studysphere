// src/app/page.tsx
"use client";

import { useState, useEffect } from 'react';

// Types
interface Discussion {
  id: string;
  title: string;
  author: string;
  replies: number;
  timestamp: string;
  likes: number;
  userLiked: boolean;
  userDisliked: boolean;
  content?: string;
}

interface UserProfile {
  email: string;
  name: string;
  avatar: string;
}

// Mock data with content
const mockDiscussions: Discussion[] = [
  {
    id: '1',
    title: 'korang suka apa weh, matcha ke kopi',
    author: 'm-10446323@moe-d.edu.my',
    replies: 2,
    timestamp: '3 days ago',
    likes: 15,
    userLiked: false,
    userDisliked: false,
    content: 'Discussing preferences between matcha and coffee among educators.'
  },
  {
    id: '2',
    title: 'yes test haha',
    author: 'm-11343877@moe-d.edu.my',
    replies: 4,
    timestamp: '4 days ago',
    likes: 8,
    userLiked: false,
    userDisliked: false,
    content: 'This is a test discussion with some sample content for demonstration purposes.'
  }
];

const mockUser: UserProfile = {
  email: 'm-10446323@moe-d.edu.my',
  name: 'Ahmad Rizal',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
};

// SVG Icons
const SunIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const MessageIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const ShareIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
  </svg>
);

const PlusIcon = () => (
  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

const ArrowUpIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
  </svg>
);

const ArrowDownIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const SearchIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

export default function CommunityDiscussions() {
  const [darkMode, setDarkMode] = useState(false);
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [selectedDiscussion, setSelectedDiscussion] = useState<Discussion | null>(null);

  // Initialize data and theme
  useEffect(() => {
    // This code runs only on the client, so `localStorage` is safe to use.
    const savedDiscussions = localStorage.getItem('discussions');
    if (savedDiscussions) {
      setDiscussions(JSON.parse(savedDiscussions));
    } else {
      setDiscussions(mockDiscussions);
      localStorage.setItem('discussions', JSON.stringify(mockDiscussions));
    }

    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleVote = (discussionId: string, type: 'like' | 'dislike') => {
    const updatedDiscussions = discussions.map(discussion => {
      if (discussion.id === discussionId) {
        const newDiscussion = { ...discussion };
        
        if (type === 'like') {
          if (newDiscussion.userLiked) {
            newDiscussion.likes -= 1;
            newDiscussion.userLiked = false;
          } else {
            newDiscussion.likes += 1;
            if (newDiscussion.userDisliked) {
              newDiscussion.likes += 1;
              newDiscussion.userDisliked = false;
            }
            newDiscussion.userLiked = true;
          }
        } else if (type === 'dislike') {
          if (newDiscussion.userDisliked) {
            newDiscussion.likes += 1;
            newDiscussion.userDisliked = false;
          } else {
            newDiscussion.likes -= 1;
            if (newDiscussion.userLiked) {
              newDiscussion.likes -= 1;
              newDiscussion.userLiked = false;
            }
            newDiscussion.userDisliked = true;
          }
        }
        
        return newDiscussion;
      }
      return discussion;
    });

    setDiscussions(updatedDiscussions);
    localStorage.setItem('discussions', JSON.stringify(updatedDiscussions));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <MessageIcon />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                EduConnect
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors duration-200"
              >
                {darkMode ? <SunIcon /> : <MoonIcon />}
              </button>

              {user && (
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-8 w-8 rounded-full ring-2 ring-blue-500 dark:ring-blue-400"
                    />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {user.name}
                    </span>
                  </button>

                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 py-1 transition-all duration-200">
                      <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-700">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{user.name}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
                      </div>
                      <button className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200">
                        Profile Settings
                      </button>
                      <button className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200">
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search Bar */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 transition-colors duration-300">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search discussions..."
                  className="w-full px-4 py-3 pl-12 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-slate-500">
                  <SearchIcon />
                </div>
              </div>
            </div>

            {/* Discussions List */}
            <div className="space-y-4">
              {discussions.map((discussion) => (
                <div
                  key={discussion.id}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all duration-300 group cursor-pointer"
                  onClick={() => setSelectedDiscussion(discussion)}
                >
                  <div className="flex gap-4">
                    {/* Voting */}
                    <div className="flex flex-col items-center space-y-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVote(discussion.id, 'like');
                        }}
                        className={`p-2 rounded-lg transition-colors duration-200 ${
                          discussion.userLiked
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-400 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-500'
                        }`}
                      >
                        <ArrowUpIcon />
                      </button>
                      <span className={`font-semibold text-sm ${
                        discussion.likes > 0 
                          ? 'text-green-600 dark:text-green-400' 
                          : discussion.likes < 0 
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}>
                        {discussion.likes}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVote(discussion.id, 'dislike');
                        }}
                        className={`p-2 rounded-lg transition-colors duration-200 ${
                          discussion.userDisliked
                            ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500'
                        }`}
                      >
                        <ArrowDownIcon />
                      </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                        {discussion.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400 mb-2">
                        <span className="font-medium">{discussion.author}</span>
                        <span>{discussion.replies} replies</span>
                        <span>{discussion.timestamp}</span>
                      </div>
                      {discussion.content && (
                        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                          {discussion.content}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors duration-200"
                      >
                        <MessageIcon />
                      </button>
                      <button 
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 text-slate-400 hover:text-green-500 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors duration-200"
                      >
                        <ShareIcon />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Collective Wisdom */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 transition-colors duration-300">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
                Collective Wisdom
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'Teaching Methods', icon: '📚' },
                  { name: 'Study Techniques', icon: '💡' },
                  { name: 'Digital Tools', icon: '💻' },
                  { name: 'Classroom Resources', icon: '🏫' },
                  { name: 'Assessment Strategies', icon: '📊' }
                ].map((category) => (
                  <button
                    key={category.name}
                    className="w-full text-left px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 flex items-center space-x-2"
                  >
                    <span>{category.icon}</span>
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Share Your Idea */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-center">
                <PlusIcon />
                <h3 className="text-lg font-semibold mb-2">Share Your Idea</h3>
                <p className="text-blue-100 text-sm mb-4">
                  Contribute to the community and help fellow educators grow.
                </p>
                <button className="w-full bg-white text-blue-600 font-semibold py-3 px-4 rounded-xl hover:bg-blue-50 transition-colors duration-200 shadow-md">
                  Share Your Wisdom
                </button>
              </div>
            </div>

            {/* Discussion Content Preview */}
            {selectedDiscussion && (
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 transition-colors duration-300">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                  {selectedDiscussion.title}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400 mb-3">
                  <span className="font-medium">{selectedDiscussion.author}</span>
                  <span>{selectedDiscussion.replies} replies</span>
                  <span>{selectedDiscussion.timestamp}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedDiscussion.content || "No content available for this discussion."}
                  </p>
                </div>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-200 dark:border-slate-600">
                  <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200">
                    Read Full Discussion
                  </button>
                  <button 
                    onClick={() => setSelectedDiscussion(null)}
                    className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors duration-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
