import React from 'react';
import { Heart, Home, PlusSquare, Search, Send } from 'lucide-react';
import { currentUser } from '../mockData';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const Header = ({ activeTab, setActiveTab }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <h1 className="text-2xl font-semibold font-serif cursor-pointer">Instagram</h1>
        
        <div className="hidden md:flex items-center gap-6">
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
          <button className="transition-opacity hover:opacity-60">
            <Send size={24} />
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
      </div>
    </header>
  );
};

export default Header;