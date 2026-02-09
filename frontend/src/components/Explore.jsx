import React from 'react';
import { explorePosts } from '../mockData';

const Explore = () => {
  return (
    <div className="max-w-5xl mx-auto pt-20 pb-20 px-4">
      <div className="grid grid-cols-3 gap-1 md:gap-4">
        {explorePosts.map((image, index) => (
          <div 
            key={index}
            className="aspect-square bg-gray-100 cursor-pointer overflow-hidden group"
          >
            <img 
              src={image} 
              alt={`Explore ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;