import React from 'react';
import { currentUser, posts } from '../mockData';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Grid, Bookmark, User, Settings } from 'lucide-react';

const Profile = () => {
  const userPosts = posts.filter(post => post.username === 'johndoe');
  const allPostImages = posts.map(p => p.image);

  return (
    <div className="max-w-5xl mx-auto pt-20 pb-20 px-4">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row gap-8 md:gap-16 mb-12 pb-12 border-b border-gray-200">
        <div className="flex justify-center md:justify-start">
          <Avatar className="w-32 h-32 md:w-40 md:h-40">
            <AvatarImage src={currentUser.avatar} alt={currentUser.username} />
            <AvatarFallback>{currentUser.username[0].toUpperCase()}</AvatarFallback>
          </Avatar>
        </div>
        
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
            <h2 className="text-xl font-light">{currentUser.username}</h2>
            <div className="flex gap-2">
              <button className="px-6 py-1.5 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold text-sm transition-colors">
                Edit profile
              </button>
              <button className="px-6 py-1.5 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold text-sm transition-colors">
                View archive
              </button>
              <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings size={20} />
              </button>
            </div>
          </div>
          
          <div className="flex gap-8 mb-6">
            <div className="text-center md:text-left">
              <span className="font-semibold">{currentUser.posts}</span>
              <span className="text-gray-600 ml-1">posts</span>
            </div>
            <div className="text-center md:text-left cursor-pointer hover:opacity-60 transition-opacity">
              <span className="font-semibold">{currentUser.followers.toLocaleString()}</span>
              <span className="text-gray-600 ml-1">followers</span>
            </div>
            <div className="text-center md:text-left cursor-pointer hover:opacity-60 transition-opacity">
              <span className="font-semibold">{currentUser.following}</span>
              <span className="text-gray-600 ml-1">following</span>
            </div>
          </div>
          
          <div>
            <p className="font-semibold">{currentUser.fullName}</p>
            <p className="text-sm text-gray-600">{currentUser.bio}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-12 mb-8 border-t border-gray-200">
        <button className="flex items-center gap-2 py-3 border-t border-black -mt-[1px] text-sm font-semibold">
          <Grid size={12} />
          POSTS
        </button>
        <button className="flex items-center gap-2 py-3 text-sm font-semibold text-gray-400 hover:text-gray-600 transition-colors">
          <Bookmark size={12} />
          SAVED
        </button>
        <button className="flex items-center gap-2 py-3 text-sm font-semibold text-gray-400 hover:text-gray-600 transition-colors">
          <User size={12} />
          TAGGED
        </button>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-3 gap-1 md:gap-4">
        {allPostImages.slice(0, 9).map((image, index) => (
          <div 
            key={index}
            className="aspect-square bg-gray-100 cursor-pointer overflow-hidden group"
          >
            <img 
              src={image} 
              alt={`Post ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;