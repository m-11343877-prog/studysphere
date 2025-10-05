// src/app/posts/[id]/page.tsx
"use client";

import { useState, useEffect } from 'react';

interface Comment {
  id: string;
  author: string;
  authorEmail: string;
  content: string;
  timestamp: string;
  likes: number;
  userLiked: boolean;
}

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  timestamp: string;
  comments: Comment[];
}

// Mock data
const mockPost: Post = {
  id: '1',
  title: 'Chemical Equation Balancing',
  content: '5. Add States: C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)',
  author: 'Chemistry Teacher',
  timestamp: '2 hours ago',
  comments: [
    {
      id: '1',
      author: 'Ahmad Rizal',
      authorEmail: 'm-10446323@moe-d.edu.my',
      content: 'This is very informative!',
      timestamp: '1 hour ago',
      likes: 2,
      userLiked: false
    }
  ]
};

export default function PostPage() {
  const [post, setPost] = useState<Post | null>(null);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize post data
  useEffect(() => {
    const savedPost = localStorage.getItem('currentPost');
    if (savedPost) {
      setPost(JSON.parse(savedPost));
    } else {
      setPost(mockPost);
      localStorage.setItem('currentPost', JSON.stringify(mockPost));
    }
  }, []);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !post) return;

    setIsSubmitting(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const comment: Comment = {
      id: Date.now().toString(),
      author: 'Current User', // Replace with actual user data
      authorEmail: 'user@example.com', // Replace with actual user email
      content: newComment,
      timestamp: 'Just now',
      likes: 0,
      userLiked: false
    };

    const updatedPost = {
      ...post,
      comments: [comment, ...post.comments]
    };

    setPost(updatedPost);
    localStorage.setItem('currentPost', JSON.stringify(updatedPost));
    setNewComment('');
    setIsSubmitting(false);
  };

  const handleLikeComment = (commentId: string) => {
    if (!post) return;

    const updatedComments = post.comments.map(comment => {
      if (comment.id === commentId) {
        const newLikes = comment.userLiked ? comment.likes - 1 : comment.likes + 1;
        return {
          ...comment,
          likes: newLikes,
          userLiked: !comment.userLiked
        };
      }
      return comment;
    });

    const updatedPost = {
      ...post,
      comments: updatedComments
    };

    setPost(updatedPost);
    localStorage.setItem('currentPost', JSON.stringify(updatedPost));
  };

  if (!post) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Post Content */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 transition-colors duration-300 mb-8">
          {/* Post Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              {post.title}
            </h1>
            
            {/* Chemical Equation */}
            <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6 mb-4">
              <p className="text-lg font-mono text-slate-800 dark:text-slate-200 text-center">
                {post.content}
              </p>
            </div>

            {/* Steps */}
            <div className="space-y-3 text-slate-700 dark:text-slate-300">
              <div className="flex items-start space-x-3">
                <span className="font-semibold min-w-[20px]">H:</span>
                <span>Left=8, Right=8 ▼</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="font-semibold min-w-[20px]">O:</span>
                <span>Left=10, Right=10 ▼</span>
              </div>
            </div>
          </div>

          {/* Post Meta */}
          <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-700">
            <span>Posted by {post.author} • {post.timestamp}</span>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 transition-colors duration-300">
          {/* Comments Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Discussion ({post.comments.length})
            </h2>
          </div>

          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="mb-8">
            <div className="mb-4">
              <label htmlFor="comment" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Join the conversation
              </label>
              <textarea
                id="comment"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your thoughts..."
                rows={4}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 resize-none"
                disabled={isSubmitting}
              />
            </div>
            <button
              type="submit"
              disabled={!newComment.trim() || isSubmitting}
              className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors duration-200 font-medium flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Posting...</span>
                </>
              ) : (
                <span>Post Comment</span>
              )}
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-6">
            {post.comments.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-slate-400 dark:text-slate-600 mb-3">
                  <svg className="h-12 w-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <p className="text-slate-500 dark:text-slate-400">No comments yet. Be the first to comment!</p>
              </div>
            ) : (
              post.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-slate-50 dark:bg-slate-700 rounded-xl p-4 transition-colors duration-200"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                        {comment.author}
                      </h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {comment.authorEmail} • {comment.timestamp}
                      </p>
                    </div>
                    <button
                      onClick={() => handleLikeComment(comment.id)}
                      className={`flex items-center space-x-1 px-3 py-1 rounded-lg transition-colors duration-200 ${
                        comment.userLiked
                          ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                          : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20'
                      }`}
                    >
                      <svg
                        className={`h-4 w-4 ${comment.userLiked ? 'fill-current' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                      <span className="text-sm font-medium">{comment.likes}</span>
                    </button>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {comment.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
