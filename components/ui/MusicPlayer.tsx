// components/MusicPlayer.tsx
'use client'
import React from 'react';
import { useAudioPlayer } from './AudioPlayerContext';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Share, Loader } from 'lucide-react';

const MusicPlayer: React.FC = () => {
  const {
    currentSong,
    isPlaying,
    progress,
    volume,
    duration,
    currentTime,
    play,
    pause,
    resume,
    setVolume,
    seek,
  } = useAudioPlayer();

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    seek(percent * 100);
  };

  const handlePlayPause = async () => {
    if (isPlaying) {
      pause();
    } else if (currentSong) {
      await resume();
    }
  };

  if (!currentSong) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-lg border-t border-gray-700 p-4 z-50">
      <div className="max-w-7xl mx-auto">
        {/* Progress Bar */}
        <div
          className="w-full bg-gray-700 h-1 rounded mb-4 cursor-pointer group"
          onClick={handleProgressClick}
        >
          <div
            className="bg-emerald-500 h-1 rounded transition-all duration-100 relative group-hover:bg-emerald-400"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        {/* Time Display */}
        <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="flex items-center justify-between">
          {/* Song Info */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <img
              src={currentSong.cover}
              alt={currentSong.title}
              className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-white font-semibold truncate text-sm">
                {currentSong.title}
              </h4>
              <p className="text-gray-400 text-xs truncate">
                {currentSong.artist}
              </p>
            </div>
            <button className="p-2 text-gray-400 hover:text-white transition-colors flex-shrink-0">
              <Heart size={18} />
            </button>
            <button className="p-2 text-gray-400 hover:text-white transition-colors flex-shrink-0">
              <Share size={18} />
            </button>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4 flex-1 justify-center">
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <SkipBack size={22} />
            </button>
            
            <button
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handlePlayPause}
              disabled={!currentSong}
            >
              {isPlaying ? (
                <Pause size={24} className="text-black" />
              ) : (
                <Play size={24} className="text-black ml-1" />
              )}
            </button>
            
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <SkipForward size={22} />
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-3 flex-1 justify-end">
            <Volume2 size={18} className="text-gray-400" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume * 100}
              onChange={(e) => setVolume(parseInt(e.target.value) / 100)}
              className="w-24 accent-emerald-500"
            />
          </div>
        </div>

        {/* Loading State */}
        {isPlaying && currentTime === 0 && (
          <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm rounded-lg flex items-center justify-center">
            <div className="flex items-center gap-2 text-emerald-400">
              <Loader size={20} className="animate-spin" />
              <span className="text-sm">Loading audio...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MusicPlayer;