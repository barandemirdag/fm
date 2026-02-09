import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { stories } from '../mockData';
import { Plus } from 'lucide-react';

const Stories = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col items-center gap-1 min-w-fit cursor-pointer">
            <div className={`relative p-[2px] rounded-full ${story.hasNewStory ? 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500' : 'bg-gray-200'}`}>
              <div className="bg-white p-[2px] rounded-full">
                <Avatar className="w-14 h-14">
                  <AvatarImage src={story.avatar} alt={story.username} />
                  <AvatarFallback>{story.username[0].toUpperCase()}</AvatarFallback>
                </Avatar>
              </div>
              {story.isOwn && (
                <div className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-1">
                  <Plus size={12} className="text-white" />
                </div>
              )}
            </div>
            <span className="text-xs text-gray-800 max-w-[64px] truncate">
              {story.isOwn ? 'Your Story' : story.username}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stories;