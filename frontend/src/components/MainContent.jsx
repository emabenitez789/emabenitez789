import React from 'react';
import { Play, MoreHorizontal, Clock, Heart } from 'lucide-react';
import { mockPlaylists, mockSongs, mockArtists, mockRecentlyPlayed } from '../data/mockData';

const MainContent = ({ currentView, currentPlaylist, onSongSelect, currentSong }) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const PlaylistCard = ({ playlist, size = 'normal' }) => (
    <div 
      className={`bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-all duration-300 group cursor-pointer ${
        size === 'large' ? 'p-6' : ''
      }`}
    >
      <div className="relative mb-4">
        <img 
          src={playlist.image} 
          alt={playlist.name} 
          className={`w-full rounded-md shadow-lg ${
            size === 'large' ? 'aspect-square' : 'aspect-square'
          }`}
        />
        <button className="absolute bottom-2 right-2 bg-green-500 rounded-full p-3 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:scale-105">
          <Play size={20} className="text-black fill-current ml-0.5" />
        </button>
      </div>
      <h3 className="text-white font-semibold mb-2 line-clamp-1">{playlist.name}</h3>
      <p className="text-gray-400 text-sm line-clamp-2">{playlist.description}</p>
    </div>
  );

  const ArtistCard = ({ artist }) => (
    <div className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-all duration-300 group cursor-pointer">
      <div className="relative mb-4">
        <img 
          src={artist.image} 
          alt={artist.name} 
          className="w-full aspect-square rounded-full shadow-lg"
        />
        <button className="absolute bottom-2 right-2 bg-green-500 rounded-full p-3 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:scale-105">
          <Play size={20} className="text-black fill-current ml-0.5" />
        </button>
      </div>
      <h3 className="text-white font-semibold mb-1">{artist.name}</h3>
      <p className="text-gray-400 text-sm">Artist</p>
    </div>
  );

  const SongRow = ({ song, index }) => (
    <div 
      className={`grid grid-cols-12 gap-4 px-4 py-2 rounded hover:bg-gray-800 transition-colors group cursor-pointer ${
        currentSong?.id === song.id ? 'bg-gray-800' : ''
      }`}
      onClick={() => onSongSelect(song)}
    >
      <div className="col-span-6 flex items-center space-x-4">
        <span className="text-gray-400 text-sm w-4 text-center group-hover:hidden">
          {index + 1}
        </span>
        <button className="hidden group-hover:block text-white hover:scale-110 transition-transform">
          <Play size={16} className="fill-current" />
        </button>
        <img src={song.image} alt={song.title} className="w-10 h-10 rounded" />
        <div>
          <p className={`text-sm font-medium ${currentSong?.id === song.id ? 'text-green-500' : 'text-white'}`}>
            {song.title}
          </p>
          <p className="text-gray-400 text-xs">{song.artist}</p>
        </div>
      </div>
      <div className="col-span-4 flex items-center">
        <p className="text-gray-400 text-sm">{song.album}</p>
      </div>
      <div className="col-span-1 flex items-center">
        <button className="text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
          <Heart size={16} />
        </button>
      </div>
      <div className="col-span-1 flex items-center justify-end">
        <span className="text-gray-400 text-sm">{song.duration}</span>
        <button className="ml-4 text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
          <MoreHorizontal size={16} />
        </button>
      </div>
    </div>
  );

  if (currentView === 'home') {
    return (
      <div className="flex-1 bg-gradient-to-b from-gray-900 to-black text-white overflow-y-auto">
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-8">{getGreeting()}</h1>
          
          {/* Recently Played Grid */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {mockRecentlyPlayed.slice(0, 6).map((item) => (
              <div 
                key={item.id} 
                className="bg-gray-800 rounded flex items-center hover:bg-gray-700 transition-colors cursor-pointer group"
              >
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className={`w-20 h-20 ${item.type === 'artist' ? 'rounded-full' : 'rounded-l'}`}
                />
                <div className="px-4 flex-1">
                  <p className="text-white font-semibold">{item.name}</p>
                </div>
                <button className="mr-4 bg-green-500 rounded-full p-2 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                  <Play size={16} className="text-black fill-current ml-0.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Made for You */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Made for you</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {mockPlaylists.slice(0, 5).map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          </section>

          {/* Popular Artists */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Popular artists</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {mockArtists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (currentView === 'search') {
    return (
      <div className="flex-1 bg-gradient-to-b from-gray-900 to-black text-white overflow-y-auto">
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-8">Search</h1>
          
          <div className="mb-8">
            <input
              type="text"
              placeholder="What do you want to listen to?"
              className="w-full bg-white text-black rounded-full px-6 py-3 text-sm placeholder-gray-500 focus:outline-none"
            />
          </div>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Browse all</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {mockPlaylists.map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (currentView === 'playlist' && currentPlaylist) {
    const playlistSongs = mockSongs.filter(song => song.playlistId === currentPlaylist.id);
    
    return (
      <div className="flex-1 bg-gradient-to-b from-green-800 via-green-900 to-black text-white overflow-y-auto">
        <div className="p-8">
          {/* Playlist Header */}
          <div className="flex items-end space-x-6 mb-8">
            <img 
              src={currentPlaylist.image} 
              alt={currentPlaylist.name} 
              className="w-60 h-60 rounded-lg shadow-2xl"
            />
            <div>
              <p className="text-sm font-medium uppercase tracking-wide">Playlist</p>
              <h1 className="text-6xl font-bold mb-4">{currentPlaylist.name}</h1>
              <p className="text-gray-300 mb-2">{currentPlaylist.description}</p>
              <div className="flex items-center text-sm text-gray-300">
                <span>Spotify</span>
                <span className="mx-1">•</span>
                <span>{playlistSongs.length} songs</span>
              </div>
            </div>
          </div>

          {/* Play Button */}
          <div className="flex items-center space-x-6 mb-8">
            <button className="bg-green-500 rounded-full p-4 hover:scale-105 transition-transform shadow-lg">
              <Play size={24} className="text-black fill-current ml-1" />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <Heart size={32} />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <MoreHorizontal size={32} />
            </button>
          </div>

          {/* Songs List */}
          <div className="bg-black bg-opacity-20 rounded-lg">
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-gray-700">
              <div className="col-span-6 text-gray-400 text-sm font-medium"># TITLE</div>
              <div className="col-span-4 text-gray-400 text-sm font-medium">ALBUM</div>
              <div className="col-span-1"></div>
              <div className="col-span-1 flex justify-end">
                <Clock size={16} className="text-gray-400" />
              </div>
            </div>

            {/* Song Rows */}
            <div className="py-2">
              {playlistSongs.map((song, index) => (
                <SongRow key={song.id} song={song} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default view for other sections
  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black text-white overflow-y-auto">
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-8">
          {currentView === 'library' && 'Your Library'}
          {currentView === 'liked' && 'Liked Songs'}
          {currentView === 'create' && 'Create Playlist'}
          {currentView === 'downloaded' && 'Downloaded Music'}
        </h1>
        <p className="text-gray-400">This section is coming soon...</p>
      </div>
    </div>
  );
};

export default MainContent;