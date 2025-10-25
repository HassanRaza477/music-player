// components/HomePage.tsx
'use client'
import React, { useState, useEffect } from 'react';
import { Song } from '@/lib/type';
import { itunesAPI } from '@/lib/itunes-api';
import SongCard from '@/components/ui/SongCard';
import { useAudioPlayer } from './AudioPlayerContext';
import { 
  Play, 
  Shuffle, 
  TrendingUp, 
  Clock, 
  Heart, 
  Search, 
  Music, 
  Star, 
  Radio,
  Mic2,
  Album,
  Users,
  Zap,
  Crown,
  Sparkles,
  Calendar,
  Headphones
} from 'lucide-react';

const HomePage = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [featuredSongs, setFeaturedSongs] = useState<Song[]>([]);
  const [popularSongs, setPopularSongs] = useState<Song[]>([]);
  const [newReleases, setNewReleases] = useState<Song[]>([]);
  const [topArtists, setTopArtists] = useState<Song[]>([]);
  const [moodPlaylists, setMoodPlaylists] = useState<Song[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const { currentSong, isPlaying, play } = useAudioPlayer();

  useEffect(() => {
    loadInitialData();
  }, []);

 const loadInitialData = async () => {
  setLoading(true);
  setError(null);
  try {
    console.log('Loading initial music data from iTunes...');
    
    // Load popular songs with duplicate removal
    const popular = await itunesAPI.getPopularSongs(20);
    const uniquePopular = popular.filter((song, index, self) =>
      index === self.findIndex(s => s.id === song.id)
    );
    setPopularSongs(uniquePopular);
    setSongs(uniquePopular);

    // Load featured songs with duplicate removal
    const featured = await itunesAPI.getFeaturedSongs(15);
    const uniqueFeatured = featured.filter((song, index, self) =>
      index === self.findIndex(s => s.id === song.id)
    );
    setFeaturedSongs(uniqueFeatured);

    console.log('iTunes data loaded successfully:', {
      popular: uniquePopular.length,
      featured: uniqueFeatured.length
    });
  } catch (error) {
    console.error('Error loading initial data:', error);
    setError('Failed to load music data. Please check your internet connection.');
  } finally {
    setLoading(false);
  }
};
  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      setSearchResults([]);
      setSearching(false);
      return;
    }

    setSearching(true);
    setError(null);
    try {
      console.log('Searching iTunes for:', query);
      const results = await itunesAPI.searchSongs(query, 30);
      setSearchResults(results);
      console.log('iTunes search results:', results.length);
    } catch (error) {
      console.error('Error searching:', error);
      setError('Search failed. Please try again.');
    } finally {
      setSearching(false);
    }
  };

  const handleSongSelect = (song: Song) => {
    console.log('Playing song:', song.title, 'URL:', song.audioUrl);
    play(song);
  };

  const playRandomSong = () => {
    const availableSongs = searchQuery ? searchResults : songs;
    if (availableSongs.length > 0) {
      const randomSong = availableSongs[Math.floor(Math.random() * availableSongs.length)];
      play(randomSong);
    }
  };

  const playFeaturedPlaylist = () => {
    if (featuredSongs.length > 0) {
      const randomSong = featuredSongs[Math.floor(Math.random() * featuredSongs.length)];
      play(randomSong);
    }
  };

  const categories = [
    { id: 'all', label: 'All Music', icon: '🎵' },
    { id: 'pop', label: 'Pop', icon: '🎤' },
    { id: 'rock', label: 'Rock', icon: '🎸' },
    { id: 'hiphop', label: 'Hip Hop', icon: '🎧' },
    { id: 'electronic', label: 'Electronic', icon: '⚡' },
    { id: 'jazz', label: 'Jazz', icon: '🎷' },
    { id: 'classical', label: 'Classical', icon: '🎻' }
  ];

  const quickSearches = [
    { term: 'eminem', label: 'Eminem', icon: '👑' },
    { term: 'taylor swift', label: 'Taylor Swift', icon: '🎤' },
    { term: 'ed sheeran', label: 'Ed Sheeran', icon: '🧑‍🎤' },
    { term: 'bollywood', label: 'Bollywood', icon: '🎬' },
    { term: 'rock classics', label: 'Rock Classics', icon: '🎸' },
    { term: 'pop hits', label: 'Pop Hits', icon: '📀' },
    { term: 'hip hop', label: 'Hip Hop', icon: '🎧' },
    { term: 'jazz lounge', label: 'Jazz Lounge', icon: '🎷' }
  ];

  const playlists = [
    { name: 'Recently Played', icon: <Clock size={20} />, count: '12 songs', color: 'from-blue-500 to-cyan-600' },
    { name: 'Top Hits 2024', icon: <Crown size={20} />, count: '25 songs', color: 'from-yellow-500 to-orange-600' },
    { name: 'Liked Songs', icon: <Heart size={20} />, count: '45 songs', color: 'from-pink-500 to-rose-600' },
    { name: 'iTunes Charts', icon: <TrendingUp size={20} />, count: '20 songs', color: 'from-green-500 to-emerald-600' },
    { name: 'Daily Mix', icon: <Shuffle size={20} />, count: '30 songs', color: 'from-purple-500 to-indigo-600' },
    { name: 'Discover Weekly', icon: <Sparkles size={20} />, count: '28 songs', color: 'from-indigo-500 to-blue-600' }
  ];

  const moods = [
    { name: 'Chill Vibes', emoji: '😌', color: 'from-blue-400 to-cyan-500' },
    { name: 'Energy Boost', emoji: '⚡', color: 'from-yellow-400 to-orange-500' },
    { name: 'Focus Mode', emoji: '🎯', color: 'from-green-400 to-emerald-500' },
    { name: 'Workout', emoji: '💪', color: 'from-red-400 to-pink-500' },
    { name: 'Relax', emoji: '🌙', color: 'from-purple-400 to-indigo-500' },
    { name: 'Party', emoji: '🎉', color: 'from-pink-400 to-rose-500' }
  ];

  const displaySongs = searchQuery ? searchResults : songs;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8 pt-24">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-12">
            
            {/* Hero Section Skeleton */}
            <div className="space-y-6">
              <div className="h-12 bg-gray-800 rounded-2xl w-1/3"></div>
              <div className="h-6 bg-gray-800 rounded w-1/4"></div>
              <div className="h-16 bg-gray-800 rounded-2xl w-full max-w-2xl"></div>
            </div>

            {/* Categories Skeleton */}
            <div className="flex gap-4 overflow-x-auto pb-4">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="h-12 bg-gray-800 rounded-full w-32 flex-shrink-0"></div>
              ))}
            </div>

            {/* Playlists Skeleton */}
            <div className="space-y-4">
              <div className="h-8 bg-gray-800 rounded w-1/4"></div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-gray-800 rounded-2xl p-4 space-y-3">
                    <div className="w-12 h-12 bg-gray-700 rounded-xl"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Songs Grid Skeleton */}
            <div className="space-y-4">
              <div className="h-8 bg-gray-800 rounded w-1/4"></div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {[...Array(15)].map((_, i) => (
                  <div key={i} className="bg-gray-800 rounded-2xl p-4 space-y-4">
                    <div className="bg-gray-700 rounded-xl h-48 w-full"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white pb-32">
      
      {/* Hero Section */}
      <section className="relative p-8 pb-12 pt-28">
        <div className="max-w-7xl mx-auto">
          {/* Background Effects */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 text-center mb-12">
            <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              {searchQuery ? `"${searchQuery}"` : 'Discover Your Sound'}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              {searchQuery 
                ? `${searchResults.length} amazing songs found` 
                : 'Stream millions of songs, discover new artists, and create perfect playlists'}
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative group">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-emerald-400 transition-colors" size={24} />
                <input
                  type="text"
                  placeholder="Search for songs, artists, or albums..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full px-6 py-5 pl-16 bg-gray-800/50 border-2 border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/30 focus:border-emerald-500 backdrop-blur-sm transition-all duration-300 text-lg group-hover:bg-gray-800/70"
                />
                {searching && (
                  <div className="absolute right-6 top-1/2 transform -translate-y-1/2">
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-emerald-500 border-t-transparent"></div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            {!searchQuery && (
              <div className="flex justify-center gap-4 mb-8">
                <button 
                  onClick={playRandomSong}
                  className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-emerald-500/25"
                >
                  <Shuffle size={24} />
                  <span className="text-lg font-semibold">Shuffle Play</span>
                </button>
                <button 
                  onClick={playFeaturedPlaylist}
                  className="flex items-center gap-3 px-8 py-4 bg-gray-800/50 hover:bg-gray-700/50 border-2 border-gray-600 hover:border-emerald-500/50 rounded-2xl transition-all duration-300 backdrop-blur-sm"
                >
                  <Play size={24} />
                  <span className="text-lg font-semibold">Featured Playlist</span>
                </button>
              </div>
            )}
          </div>

          {/* Quick Search Tags */}
          {!searchQuery && (
            <div className="relative z-10 text-center">
              <p className="text-gray-400 text-lg mb-4">Trending Searches</p>
              <div className="flex flex-wrap justify-center gap-3">
                {quickSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(search.term)}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-800/50 hover:bg-emerald-500/20 rounded-full text-gray-300 hover:text-emerald-300 transition-all duration-300 border border-gray-600 hover:border-emerald-500/30 group"
                  >
                    <span className="text-lg">{search.icon}</span>
                    <span className="font-medium">{search.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <main className="px-8 space-y-16">
        <div className="max-w-7xl mx-auto">
          
          {/* Categories Navigation */}
          {!searchQuery && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Zap size={28} className="text-emerald-400" />
                Browse Categories
              </h2>
              <div className="flex gap-3 overflow-x-auto pb-4 custom-scrollbar">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-2xl transition-all duration-300 flex-shrink-0 border-2 ${
                      activeCategory === category.id
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                        : 'bg-gray-800/50 border-gray-600 text-gray-300 hover:border-emerald-500/30'
                    }`}
                  >
                    <span className="text-xl">{category.icon}</span>
                    <span className="font-semibold">{category.label}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {searching ? (
            <div className="flex justify-center items-center py-20">
              <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-500 border-t-transparent mx-auto mb-4"></div>
                <p className="text-xl text-gray-400">Searching iTunes for "{searchQuery}"...</p>
                <p className="text-gray-500 mt-2">Discovering amazing music for you</p>
              </div>
            </div>
          ) : (
            <>
              {/* Your Library Playlists */}
              {!searchQuery && (
                <section className="mb-16">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                      <Headphones size={28} className="text-emerald-400" />
                      Your Library
                    </h2>
                    <button className="text-emerald-400 hover:text-emerald-300 text-lg font-semibold flex items-center gap-2">
                      Show all
                      <span>→</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {playlists.map((playlist, index) => (
                      <div
                        key={index}
                        className="group relative bg-gray-800/30 hover:bg-gray-800/50 rounded-2xl p-5 cursor-pointer transition-all duration-300 border border-gray-700 hover:border-emerald-500/30 backdrop-blur-sm"
                      >
                        <div className={`w-14 h-14 bg-gradient-to-br ${playlist.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                          {playlist.icon}
                        </div>
                        <h3 className="font-semibold text-white group-hover:text-emerald-200 transition-colors mb-2">
                          {playlist.name}
                        </h3>
                        <p className="text-sm text-gray-400 group-hover:text-emerald-400/70">
                          {playlist.count}
                        </p>
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Mood & Genre Section */}
              {!searchQuery && (
                <section className="mb-16">
                  <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                    <Sparkles size={28} className="text-emerald-400" />
                    Mood & Genre
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {moods.map((mood, index) => (
                      <div
                        key={index}
                        className="group relative aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 border border-gray-700 hover:border-emerald-500/30"
                      >
                        <div className={`w-full h-full bg-gradient-to-br ${mood.color} rounded-xl flex flex-col items-center justify-center text-white shadow-2xl`}>
                          <span className="text-4xl mb-3">{mood.emoji}</span>
                          <span className="font-semibold text-center text-sm">{mood.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Featured Songs */}
              {!searchQuery && featuredSongs.length > 0 && (
                <section className="mb-16">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                      <Star size={28} className="text-emerald-400" />
                      Featured Songs
                    </h2>
                    <button className="text-emerald-400 hover:text-emerald-300 text-lg font-semibold flex items-center gap-2">
                      See all
                      <span>→</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {featuredSongs.map((song) => (
                      <SongCard
                        key={song.id}
                        song={song}
                        onSelect={handleSongSelect}
                        isPlaying={isPlaying && currentSong?.id === song.id}
                        showDetails={true}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* New Releases */}
              {!searchQuery && newReleases.length > 0 && (
                <section className="mb-16">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                      <Calendar size={28} className="text-emerald-400" />
                      New Releases
                    </h2>
                    <button className="text-emerald-400 hover:text-emerald-300 text-lg font-semibold flex items-center gap-2">
                      See all
                      <span>→</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {newReleases.map((song) => (
                      <SongCard
                        key={song.id}
                        song={song}
                        onSelect={handleSongSelect}
                        isPlaying={isPlaying && currentSong?.id === song.id}
                        showDetails={true}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Top Artists */}
              {!searchQuery && topArtists.length > 0 && (
                <section className="mb-16">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                      <Users size={28} className="text-emerald-400" />
                      Top Artists
                    </h2>
                    <button className="text-emerald-400 hover:text-emerald-300 text-lg font-semibold flex items-center gap-2">
                      See all
                      <span>→</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {topArtists.map((song) => (
                      <SongCard
                        key={song.id}
                        song={song}
                        onSelect={handleSongSelect}
                        isPlaying={isPlaying && currentSong?.id === song.id}
                        showDetails={true}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Main Songs Section */}
              <section className="mb-16">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold flex items-center gap-3">
                    <TrendingUp size={28} className="text-emerald-400" />
                    {searchQuery ? 'Search Results' : 'Popular Right Now'}
                  </h2>
                  {!searchQuery && (
                    <button className="text-emerald-400 hover:text-emerald-300 text-lg font-semibold flex items-center gap-2">
                      See all
                      <span>→</span>
                    </button>
                  )}
                </div>
                
                {displaySongs.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {displaySongs.map((song) => (
                      <SongCard
                        key={song.id}
                        song={song}
                        onSelect={handleSongSelect}
                        isPlaying={isPlaying && currentSong?.id === song.id}
                        showDetails={true}
                      />
                    ))}
                  </div>
                ) : searchQuery ? (
                  <div className="text-center py-20">
                    <Music size={64} className="text-gray-600 mx-auto mb-4" />
                    <p className="text-2xl text-gray-400 mb-2">No songs found</p>
                    <p className="text-gray-500">Try a different search term or browse our categories</p>
                  </div>
                ) : null}
              </section>

              {/* Mood Playlists */}
              {!searchQuery && moodPlaylists.length > 0 && (
                <section className="mb-16">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                      <Radio size={28} className="text-emerald-400" />
                      Mood Playlists
                    </h2>
                    <button className="text-emerald-400 hover:text-emerald-300 text-lg font-semibold flex items-center gap-2">
                      See all
                      <span>→</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {moodPlaylists.map((song) => (
                      <SongCard
                        key={song.id}
                        song={song}
                        onSelect={handleSongSelect}
                        isPlaying={isPlaying && currentSong?.id === song.id}
                        showDetails={true}
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-12 border-t border-gray-800/50 mt-16">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-lg flex items-center justify-center">
              <span className="text-sm">🎵</span>
            </div>
            <h3 className="text-xl font-bold text-white">SoundScape</h3>
          </div>
          <p className="text-gray-400 mb-4">Music data provided by iTunes Search API</p>
          <p className="text-gray-500 text-sm">© 2024 SoundScape. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;