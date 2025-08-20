import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Heart, PictureInPicture, Maximize2 } from 'lucide-react';
import { Slider } from './ui/slider';

const MusicPlayer = ({ currentSong, isPlaying, setIsPlaying, onNext, onPrevious }) => {
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [duration, setDuration] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const youtubePlayerRef = useRef(null);

  useEffect(() => {
    if (currentSong && window.YT) {
      if (youtubePlayerRef.current) {
        youtubePlayerRef.current.destroy();
      }
      
      youtubePlayerRef.current = new window.YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: currentSong.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
        },
        events: {
          onReady: (event) => {
            setDuration(event.target.getDuration());
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.ENDED) {
              onNext();
            }
          }
        }
      });
    }
  }, [currentSong, onNext]);

  useEffect(() => {
    if (youtubePlayerRef.current) {
      if (isPlaying) {
        youtubePlayerRef.current.playVideo();
      } else {
        youtubePlayerRef.current.pauseVideo();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (youtubePlayerRef.current && isPlaying) {
        const current = youtubePlayerRef.current.getCurrentTime();
        const total = youtubePlayerRef.current.getDuration();
        setProgress((current / total) * 100 || 0);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleProgressChange = (value) => {
    const newTime = (value[0] / 100) * duration;
    if (youtubePlayerRef.current) {
      youtubePlayerRef.current.seekTo(newTime);
    }
    setProgress(value[0]);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!currentSong) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 h-24 flex items-center justify-center">
        <p className="text-gray-400 text-sm">Select a song to start playing</p>
      </div>
    );
  }

  return (
    <>
      <div id="youtube-player" style={{ display: 'none' }}></div>
      
      {showVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <div className="relative w-full max-w-4xl mx-4">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <Maximize2 size={24} />
            </button>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${currentSong.youtubeId}?autoplay=${isPlaying ? 1 : 0}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 h-24 px-4">
        <div className="flex items-center justify-between h-full">
          {/* Song Info */}
          <div className="flex items-center space-x-4 w-1/3">
            <img 
              src={currentSong.image} 
              alt={currentSong.title} 
              className="w-14 h-14 rounded"
            />
            <div>
              <p className="text-white text-sm font-medium">{currentSong.title}</p>
              <p className="text-gray-400 text-xs">{currentSong.artist}</p>
            </div>
            <button className="text-gray-400 hover:text-white transition-colors">
              <Heart size={16} />
            </button>
            <button 
              onClick={() => setShowVideo(true)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <PictureInPicture size={16} />
            </button>
          </div>

          {/* Player Controls */}
          <div className="flex flex-col items-center w-1/3 max-w-md">
            <div className="flex items-center space-x-4 mb-2">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Shuffle size={16} />
              </button>
              <button 
                onClick={onPrevious}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <SkipBack size={20} />
              </button>
              <button
                onClick={handlePlayPause}
                className="bg-white text-black rounded-full p-2 hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>
              <button 
                onClick={onNext}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <SkipForward size={20} />
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Repeat size={16} />
              </button>
            </div>
            
            {/* Progress Bar */}
            <div className="flex items-center space-x-2 w-full">
              <span className="text-xs text-gray-400 min-w-[40px]">
                {formatTime((progress / 100) * duration)}
              </span>
              <Slider
                value={[progress]}
                onValueChange={handleProgressChange}
                max={100}
                step={1}
                className="flex-1"
              />
              <span className="text-xs text-gray-400 min-w-[40px]">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Volume Controls */}
          <div className="flex items-center space-x-2 w-1/3 justify-end">
            <Volume2 size={16} className="text-gray-400" />
            <Slider
              value={[volume]}
              onValueChange={(value) => setVolume(value[0])}
              max={100}
              step={1}
              className="w-24"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default MusicPlayer;