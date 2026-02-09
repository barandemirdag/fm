import React from 'react';
import Stories from './Stories';
import Post from './Post';
import { posts } from '../mockData';

const Feed = () => {
  return (
    <div className="max-w-[470px] mx-auto pt-20 pb-20 px-4">
      <Stories />
      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
};

export default Feed;