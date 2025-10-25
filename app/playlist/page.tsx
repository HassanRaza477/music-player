'use client'
import React, { useState, useEffect } from 'react';
import { Song } from '@/lib/type';
import { itunesAPI } from '@/lib/itunes-api';
import { useAudioPlayer } from '@/components/ui/AudioPlayerContext';
import { 
  Play, 
  Shuffle, 
  Plus, 
  MoreHorizontal, 
  Users,
  ListMusic,
  TrendingUp
} from 'lucide-react';

interface Playlist {
  id: string;
  name: string;
  description: string;
  cover: string;
  songs: Song[];
  duration: string;
  songCount: number;
  created: string;
  isPublic: boolean;
}

const PlaylistsPage: React.FC = () => {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [featuredPlaylists, setFeaturedPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const { play } = useAudioPlayer();

  useEffect(() => {
    loadPlaylists();
  }, []);

  const loadPlaylists = async () => {
    setLoading(true);
    try {
      // Load sample songs for playlists
      const [popSongs, rockSongs, chillSongs, workoutSongs] = await Promise.all([
        itunesAPI.searchSongs('pop hits', 15),
        itunesAPI.searchSongs('rock classics', 12),
        itunesAPI.searchSongs('chill lofi', 18),
        itunesAPI.searchSongs('workout music', 10)
      ]);

      const userPlaylists: Playlist[] = [
        {
          id: 'user-1',
          name: 'My Favorites',
          description: 'Your most loved tracks',
          cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
          songs: popSongs.slice(0, 8),
          duration: '45 min',
          songCount: 8,
          created: '2024-01-15',
          isPublic: false
        },
        {
          id: 'user-2',
          name: 'Chill Vibes',
          description: 'Perfect for relaxing moments',
          cover: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
          songs: chillSongs,
          duration: '1 hr 20 min',
          songCount: 18,
          created: '2024-01-10',
          isPublic: true
        },
        {
          id: 'user-3',
          name: 'Workout Mix',
          description: 'Energy boost for your exercises',
          cover: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop',
          songs: workoutSongs,
          duration: '35 min',
          songCount: 10,
          created: '2024-01-08',
          isPublic: true
        },
        {
          id: 'user-4',
          name: 'Road Trip',
          description: 'The ultimate driving playlist',
          cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
          songs: rockSongs,
          duration: '50 min',
          songCount: 12,
          created: '2024-01-05',
          isPublic: true
        }
      ];

      const featured: Playlist[] = [
        {
          id: 'featured-1',
          name: 'Top Hits 2024',
          description: 'The biggest songs of the year',
          cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
          songs: popSongs.slice(0, 15),
          duration: '1 hr 15 min',
          songCount: 15,
          created: '2024-01-01',
          isPublic: true
        },
        {
          id: 'featured-2',
          name: 'Throwback Classics',
          description: 'Nostalgic hits from the past',
          cover: 'https://images.unsplash.com/photo-1571974599782-87624638275f?w=400&h=400&fit=crop',
          songs: rockSongs,
          duration: '55 min',
          songCount: 12,
          created: '2024-01-01',
          isPublic: true
        },
        {
          id: 'featured-3',
          name: 'Focus Flow',
          description: 'Concentration enhancing tracks',
          cover: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=400&fit=crop',
          songs: chillSongs.slice(0, 10),
          duration: '40 min',
          songCount: 10,
          created: '2024-01-01',
          isPublic: true
        },
        {
          id: 'featured-4',
          name: 'Party Anthems',
          description: 'Get the celebration started',
          cover: 'https://images.unsplash.com/photo-1530651788726-1dbf58eeef1f?w=400&h=400&fit=crop',
          songs: popSongs.slice(5, 15),
          duration: '1 hr',
          songCount: 10,
          created: '2024-01-01',
          isPublic: true
        }
      ];

      setPlaylists(userPlaylists);
      setFeaturedPlaylists(featured);
    } catch (error) {
      console.error('Error loading playlists:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNewPlaylist = () => {
    if (!newPlaylistName.trim()) return;

    const newPlaylist: Playlist = {
      id: `new-${Date.now()}`,
      name: newPlaylistName,
      description: 'Your new playlist',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
      songs: [],
      duration: '0 min',
      songCount: 0,
      created: new Date().toISOString().split('T')[0],
      isPublic: false
    };

    setPlaylists(prev => [newPlaylist, ...prev]);
    setNewPlaylistName('');
    setShowCreateModal(false);
  };

  const playPlaylist = (playlist: Playlist) => {
    if (playlist.songs.length > 0) {
      play(playlist.songs[0]);
    }
  };

  const shufflePlaylist = (playlist: Playlist) => {
    if (playlist.songs.length > 0) {
      const randomSong = playlist.songs[Math.floor(Math.random() * playlist.songs.length)];
      play(randomSong);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8 pt-24">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-12">
            {/* Header Skeleton */}
            <div className="flex items-center justify-between">
              <div>
                <div className="h-10 bg-gray-800 rounded w-48 mb-4"></div>
                <div className="h-6 bg-gray-800 rounded w-64"></div>
              </div>
              <div className="h-12 bg-gray-800 rounded-full w-40"></div>
            </div>

            {/* Playlists Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={`skeleton-${i}`} className="bg-gray-800/50 rounded-2xl p-4 space-y-4">
                  <div className="bg-gray-700 rounded-xl aspect-square w-full"></div>
                  <div className="space-y-2">
                    <div className="h-5 bg-gray-700 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                    <div className="h-3 bg-gray-700 rounded w-1/3"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white pb-32">
      {/* Header */}
      <div className="p-8 pt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Your Playlists
              </h1>
              <p className="text-gray-400 text-lg">
                Create and manage your music collections
              </p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-emerald-500/25"
            >
              <Plus size={20} />
              <span className="font-semibold">New Playlist</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Your Playlists */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <ListMusic size={28} className="text-emerald-400" />
                Your Playlists
                <span className="text-gray-400 text-lg font-normal ml-2">
                  ({playlists.length})
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {playlists.map((playlist) => (
                <div
                  key={`user-playlist-${playlist.id}`}
                  className="group relative bg-gray-800/30 hover:bg-gray-800/50 rounded-2xl p-5 transition-all duration-300 border border-gray-700 hover:border-emerald-500/30 backdrop-blur-sm"
                >
                  {/* Playlist Cover */}
                  <div className="relative mb-4 overflow-hidden rounded-xl">
                    <img
                      src={playlist.cover}
                      alt={playlist.name}
                      className="w-full aspect-square object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-2">
                      <button
                        onClick={() => playPlaylist(playlist)}
                        className="bg-emerald-500 hover:bg-emerald-600 rounded-full p-3 transition-all duration-300 transform scale-90 group-hover:scale-100"
                      >
                        <Play size={20} className="text-white ml-0.5" />
                      </button>
                      <button
                        onClick={() => shufflePlaylist(playlist)}
                        className="bg-gray-700 hover:bg-gray-600 rounded-full p-3 transition-all duration-300 transform scale-90 group-hover:scale-100"
                      >
                        <Shuffle size={20} className="text-white" />
                      </button>
                    </div>

                    {/* Song Count Badge */}
                    <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 rounded-full backdrop-blur-sm">
                      <span className="text-xs text-gray-300">{playlist.songCount} songs</span>
                    </div>
                  </div>

                  {/* Playlist Info */}
                  <div className="space-y-2">
                    <h3 className="font-semibold text-white group-hover:text-emerald-200 transition-colors text-lg truncate">
                      {playlist.name}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">
                      {playlist.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
                      <span>{playlist.duration}</span>
                      <span>{formatDate(playlist.created)}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="p-1.5 bg-black/50 rounded-lg hover:bg-black/70 transition-colors">
                      <MoreHorizontal size={16} className="text-gray-300" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Create New Playlist Card */}
              <button
                onClick={() => setShowCreateModal(true)}
                className="group relative bg-gray-800/20 hover:bg-gray-800/40 rounded-2xl p-5 transition-all duration-300 border-2 border-dashed border-gray-600 hover:border-emerald-500/50 backdrop-blur-sm flex flex-col items-center justify-center min-h-[300px]"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-cyan-600/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Plus size={32} className="text-emerald-400" />
                </div>
                <h3 className="font-semibold text-white group-hover:text-emerald-200 transition-colors text-lg text-center">
                  Create Playlist
                </h3>
                <p className="text-gray-400 text-sm text-center mt-2">
                  Start building your perfect music collection
                </p>
              </button>
            </div>
          </section>

          {/* Featured Playlists */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <TrendingUp size={28} className="text-emerald-400" />
                Featured Playlists
                <span className="text-gray-400 text-lg font-normal ml-2">
                  ({featuredPlaylists.length})
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredPlaylists.map((playlist) => (
                <div
                  key={`featured-playlist-${playlist.id}`}
                  className="group relative bg-gray-800/30 hover:bg-gray-800/50 rounded-2xl p-5 transition-all duration-300 border border-gray-700 hover:border-emerald-500/30 backdrop-blur-sm"
                >
                  <div className="relative mb-4 overflow-hidden rounded-xl">
                    <img
                      src={playlist.cover}
                      alt={playlist.name}
                      className="w-full aspect-square object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                      <button
                        onClick={() => playPlaylist(playlist)}
                        className="bg-emerald-500 hover:bg-emerald-600 rounded-full p-4 transition-all duration-300 transform scale-90 group-hover:scale-100"
                      >
                        <Play size={24} className="text-white ml-0.5" />
                      </button>
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 rounded-full backdrop-blur-sm">
                      <span className="text-xs text-gray-300">{playlist.songCount} songs</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold text-white group-hover:text-emerald-200 transition-colors text-lg truncate">
                      {playlist.name}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">
                      {playlist.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
                      <span>{playlist.duration}</span>
                      <span className="flex items-center gap-1">
                        <Users size={12} />
                        Public
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Create Playlist Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 rounded-2xl p-6 w-full max-w-md border border-gray-700">
            <h3 className="text-xl font-bold mb-4">Create New Playlist</h3>
            <input
              type="text"
              placeholder="Playlist name"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={createNewPlaylist}
                disabled={!newPlaylistName.trim()}
                className="flex-1 px-4 py-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-xl transition-colors font-semibold"
              >
                Create
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl transition-colors font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaylistsPage;