import React from 'react';
import { Home, Search, PlusSquare, Heart, User } from 'lucide-react';
import { currentUser } from '../mockData';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const BottomNav = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
      <div className="flex justify-around items-center h-14">
        <button 
          onClick={() => setActiveTab('home')}
          className={`transition-opacity hover:opacity-60 ${activeTab === 'home' ? 'opacity-100' : 'opacity-50'}`}
        >
          <Home size={24} fill={activeTab === 'home' ? 'currentColor' : 'none'} />
        </button>
        <button 
          onClick={() => setActiveTab('explore')}
          className={`transition-opacity hover:opacity-60 ${activeTab === 'explore' ? 'opacity-100' : 'opacity-50'}`}
        >
          <Search size={24} />
        </button>
        <button className="transition-opacity hover:opacity-60">
          <PlusSquare size={24} />
        </button>
        <button className="transition-opacity hover:opacity-60">
          <Heart size={24} />
        </button>
        <button 
          onClick={() => setActiveTab('profile')}
          className="transition-opacity hover:opacity-60"
        >
          <Avatar className="w-6 h-6">
            <AvatarImage src={currentUser.avatar} alt={currentUser.username} />
            <AvatarFallback>{currentUser.username[0].toUpperCase()}</AvatarFallback>
          </Avatar>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;