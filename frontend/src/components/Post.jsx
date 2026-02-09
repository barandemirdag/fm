import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile } from 'lucide-react';

const Post = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [likes, setLikes] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg mb-6">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src={post.userAvatar} alt={post.username} />
            <AvatarFallback>{post.username[0].toUpperCase()}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-semibold">{post.username}</span>
        </div>
        <button className="hover:opacity-60 transition-opacity">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Post Image */}
      <div className="w-full aspect-square bg-gray-100">
        <img 
          src={post.image} 
          alt="Post" 
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Post Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleLike}
              className="hover:opacity-60 transition-all active:scale-110"
            >
              <Heart 
                size={24} 
                fill={isLiked ? '#ed4956' : 'none'} 
                stroke={isLiked ? '#ed4956' : 'currentColor'}
                className="transition-colors"
              />
            </button>
            <button 
              onClick={() => setShowComments(!showComments)}
              className="hover:opacity-60 transition-opacity"
            >
              <MessageCircle size={24} />
            </button>
            <button className="hover:opacity-60 transition-opacity">
              <Send size={24} />
            </button>
          </div>
          <button 
            onClick={handleSave}
            className="hover:opacity-60 transition-opacity"
          >
            <Bookmark 
              size={24} 
              fill={isSaved ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        {/* Likes Count */}
        <div className="mb-2">
          <span className="text-sm font-semibold">{likes.toLocaleString()} likes</span>
        </div>

        {/* Caption */}
        <div className="mb-2">
          <span className="text-sm">
            <span className="font-semibold mr-2">{post.username}</span>
            {post.caption}
          </span>
        </div>

        {/* View Comments */}
        {post.comments > 0 && (
          <button 
            onClick={() => setShowComments(!showComments)}
            className="text-sm text-gray-500 mb-2 hover:text-gray-700 transition-colors"
          >
            View all {post.comments} comments
          </button>
        )}

        {/* Timestamp */}
        <div className="text-xs text-gray-400 uppercase mb-3">
          {post.timestamp}
        </div>

        {/* Add Comment */}
        <div className="flex items-center gap-2 pt-3 border-t border-gray-200">
          <Smile size={24} className="text-gray-400" />
          <input 
            type="text"
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 outline-none text-sm"
          />
          {comment && (
            <button 
              onClick={() => setComment('')}
              className="text-sm font-semibold text-blue-500 hover:text-blue-600 transition-colors"
            >
              Post
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Post;