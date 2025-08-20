import React from 'react';
import { Home, Search, Library, Plus, Heart, Download } from 'lucide-react';
import { mockPlaylists, mockRecentlyPlayed } from '../data/mockData';

const Sidebar = ({ currentView, setCurrentView, currentPlaylist, setCurrentPlaylist }) => {
  const navigationItems = [
    { icon: Home, label: 'Home', id: 'home' },
    { icon: Search, label: 'Search', id: 'search' },
    { icon: Library, label: 'Your Library', id: 'library' }
  ];

  const libraryItems = [
    { icon: Plus, label: 'Create Playlist', id: 'create' },
    { icon: Heart, label: 'Liked Songs', id: 'liked' },
    { icon: Download, label: 'Downloaded', id: 'downloaded' }
  ];

  return (
    <div className="w-64 bg-black text-white h-full flex flex-col">
      {/* Logo */}
      <div className="p-6 pb-4">
        <h1 className="text-white text-2xl font-bold">Spotify</h1>
      </div>

      {/* Main Navigation */}
      <nav className="px-2">
        <ul className="space-y-2">
          {navigationItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center space-x-3 w-full px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-gray-800 ${
                  currentView === item.id ? 'bg-gray-800 text-white' : 'text-gray-300'
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Library Section */}
      <div className="mt-8 px-2">
        <ul className="space-y-2">
          {libraryItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center space-x-3 w-full px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-gray-800 ${
                  currentView === item.id ? 'bg-gray-800 text-white' : 'text-gray-300'
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Playlists */}
      <div className="mt-6 flex-1 overflow-y-auto">
        <div className="px-6 pb-2">
          <hr className="border-gray-800" />
        </div>
        <div className="px-2">
          {mockPlaylists.map((playlist) => (
            <button
              key={playlist.id}
              onClick={() => {
                setCurrentPlaylist(playlist);
                setCurrentView('playlist');
              }}
              className={`flex items-center space-x-3 w-full px-4 py-2 rounded-md text-sm transition-colors hover:bg-gray-800 ${
                currentPlaylist?.id === playlist.id ? 'bg-gray-800 text-white' : 'text-gray-300'
              }`}
            >
              <img 
                src={playlist.image} 
                alt={playlist.name} 
                className="w-6 h-6 rounded-sm"
              />
              <span className="truncate">{playlist.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recently Played */}
      {currentView === 'home' && (
        <div className="mt-4 px-2 pb-4">
          <div className="px-4 pb-2">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Recently Played</h3>
          </div>
          <div className="space-y-1">
            {mockRecentlyPlayed.slice(0, 4).map((item) => (
              <button
                key={item.id}
                className="flex items-center space-x-3 w-full px-4 py-1 rounded-md text-sm transition-colors hover:bg-gray-800 text-gray-300"
              >
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className={`w-4 h-4 ${item.type === 'artist' ? 'rounded-full' : 'rounded-sm'}`}
                />
                <span className="truncate text-xs">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;