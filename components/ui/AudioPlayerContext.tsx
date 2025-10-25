// contexts/AudioPlayerContext.tsx
'use client'
import React, { createContext, useContext, useRef, useState, useEffect, useCallback } from 'react';
import { Song } from '@/lib/type';

interface AudioPlayerContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number;
  volume: number;
  duration: number;
  currentTime: number;
  play: (song: Song) => void;
  pause: () => void;
  resume: () => void;
  setVolume: (volume: number) => void;
  seek: (time: number) => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextType | undefined>(undefined);

export const AudioPlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolumeState] = useState(0.7);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize audio element
  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio();
      audioRef.current.volume = volume;
      audioRef.current.preload = 'none'; // Don't preload to avoid conflicts

      const updateProgress = () => {
        if (audioRef.current) {
          const current = audioRef.current.currentTime;
          const total = audioRef.current.duration;
          setCurrentTime(current);
          setDuration(total);
          const progressPercent = (current / total) * 100;
          setProgress(isNaN(progressPercent) ? 0 : progressPercent);
        }
      };

      const handleLoadStart = () => {
        setIsLoading(true);
      };

      const handleCanPlay = () => {
        setIsLoading(false);
      };

      const handleError = (e: Event) => {
        console.error('Audio error:', e);
        setIsLoading(false);
        setIsPlaying(false);
      };

      audioRef.current.addEventListener('timeupdate', updateProgress);
      audioRef.current.addEventListener('loadstart', handleLoadStart);
      audioRef.current.addEventListener('canplay', handleCanPlay);
      audioRef.current.addEventListener('error', handleError);
      audioRef.current.addEventListener('ended', () => {
        setIsPlaying(false);
        setProgress(0);
        setCurrentTime(0);
      });

     
      return () => {
        if (audioRef.current) {
          audioRef.current.removeEventListener('timeupdate', updateProgress);
          audioRef.current.removeEventListener('loadstart', handleLoadStart);
          audioRef.current.removeEventListener('canplay', handleCanPlay);
          audioRef.current.removeEventListener('error', handleError);
          audioRef.current.removeEventListener('ended', () => { });
          audioRef.current.pause();
          audioRef.current = null;
        }
      };
    }
  }, []);

  const play = useCallback(async (song: Song) => {
    if (!audioRef.current) return;

    try {
      // If it's the same song and already loaded, just toggle play/pause
      if (currentSong?.id === song.id) {
        if (isPlaying) {
          pause();
        } else {
          await resume();
        }
        return;
      }

      // New song - reset and load
      setIsLoading(true);
      setCurrentSong(song);

      // Pause current audio first
      audioRef.current.pause();

      // Reset and set new source
      audioRef.current.currentTime = 0;
      audioRef.current.src = song.audioUrl;

      // Wait for audio to be ready
      audioRef.current.load();

      const playAudio = () => {
        if (audioRef.current) {
          audioRef.current.play()
            .then(() => {
              setIsPlaying(true);
              setIsLoading(false);
            })
            .catch(error => {
              console.error('Error playing audio:', error);
              setIsPlaying(false);
              setIsLoading(false);
            });
        }
      };

      // If audio is already loaded, play immediately
      if (audioRef.current.readyState >= 3) { // HAVE_FUTURE_DATA
        playAudio();
      } else {
        // Wait for canplay event
        const handleCanPlayOnce = () => {
          if (audioRef.current) {
            audioRef.current.removeEventListener('canplay', handleCanPlayOnce);
            playAudio();
          }
        };
        audioRef.current.addEventListener('canplay', handleCanPlayOnce);
      }

    } catch (error) {
      console.error('Error in play function:', error);
      setIsLoading(false);
      setIsPlaying(false);
    }
  }, [currentSong, isPlaying]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const resume = useCallback(async () => {
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Error resuming audio:', error);
        setIsPlaying(false);
      }
    }
  }, []);

  const setVolume = useCallback((newVolume: number) => {
    const volumeValue = Math.max(0, Math.min(1, newVolume));
    setVolumeState(volumeValue);
    if (audioRef.current) {
      audioRef.current.volume = volumeValue;
    }
  }, []);

  const seek = useCallback((time: number) => {
    if (audioRef.current && currentSong) {
      const newTime = (time / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(time);
    }
  }, [currentSong]);

  return (
    <AudioPlayerContext.Provider
      value={{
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
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
};

export const useAudioPlayer = () => {
  const context = useContext(AudioPlayerContext);
  if (context === undefined) {
    throw new Error('useAudioPlayer must be used within an AudioPlayerProvider');
  }
  return context;
};