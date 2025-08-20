import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import MusicPlayer from './components/MusicPlayer';
import { mockSongs } from './data/mockData';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [currentPlaylist, setCurrentPlaylist] = useState(null);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  // Load YouTube API
  useEffect(() => {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

    window.onYouTubeIframeAPIReady = () => {
      console.log('YouTube API ready');
    };
  }, []);

  const handleSongSelect = (song) => {
    setCurrentSong(song);
    setCurrentSongIndex(mockSongs.findIndex(s => s.id === song.id));
    setIsPlaying(true);
  };

  const handleNext = () => {
    const nextIndex = (currentSongIndex + 1) % mockSongs.length;
    setCurrentSongIndex(nextIndex);
    setCurrentSong(mockSongs[nextIndex]);
  };

  const handlePrevious = () => {
    const prevIndex = currentSongIndex === 0 ? mockSongs.length - 1 : currentSongIndex - 1;
    setCurrentSongIndex(prevIndex);
    setCurrentSong(mockSongs[prevIndex]);
  };

  return (
    <div className="h-screen bg-black flex">
      <Sidebar 
        currentView={currentView}
        setCurrentView={setCurrentView}
        currentPlaylist={currentPlaylist}
        setCurrentPlaylist={setCurrentPlaylist}
      />
      <MainContent 
        currentView={currentView}
        currentPlaylist={currentPlaylist}
        onSongSelect={handleSongSelect}
        currentSong={currentSong}
      />
      <MusicPlayer 
        currentSong={currentSong}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </div>
  );
}

export default App;