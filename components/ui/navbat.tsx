// components/ui/navbat.tsx
'use client'
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface MenuItem {
  id: number;
  label: string;
  icon: string;
  href: string;
}

interface Playlist {
  id: number;
  name: string;
  count: string;
  href: string;
}

interface NavbarProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, searchQuery = '' }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  // Close sidebar on escape key press
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSidebarOpen(false);
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSidebarOpen]);

  // Sync local search query with prop
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen(prev => !prev);
  }, []);

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearchQuery(value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(localSearchQuery);
    }
    closeSidebar();
  };

  const handleQuickSearch = (query: string) => {
    setLocalSearchQuery(query);
    if (onSearch) {
      onSearch(query);
    }
    closeSidebar();
  };

  return (
    <>
      {/* Enhanced Main Navbar */}
      <nav className={`fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-4 transition-all duration-300 z-50 ${isScrolled
          ? 'bg-gray-900/95 backdrop-blur-lg border-b border-gray-700 shadow-2xl'
          : 'bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-700'
        }`}>
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-3 rounded-2xl hover:bg-gray-700/50 transition-all duration-200 group backdrop-blur-sm"
            aria-label="Toggle menu"
          >
            <div className="relative">
              <svg className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
          </button>

          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <span className="text-lg">🎵</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              SoundScape
            </h1>
          </Link>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-2xl mx-8">
          <form onSubmit={handleSearchSubmit} className="relative group">
            <input
              type="text"
              placeholder="Search songs, artists, albums..."
              value={localSearchQuery}
              onChange={handleSearchChange}
              className="w-full px-4 py-3 pl-12 bg-gray-800/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 backdrop-blur-sm transition-all duration-200 group-hover:bg-gray-800/70"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <svg className="w-5 h-5 text-gray-400 group-hover:text-emerald-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            {localSearchQuery && (
              <button
                type="submit"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors duration-200"
              >
                Search
              </button>
            )}
          </form>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <button className="p-3 rounded-2xl hover:bg-gray-700/50 transition-all duration-200 group backdrop-blur-sm relative">
            <svg className="w-6 h-6 text-gray-300 group-hover:text-emerald-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-gray-900"></div>
          </button>

          <div className="w-10 h-10 bg-gradient-to-r from-emerald-600 to-cyan-700 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:shadow-emerald-500/20 transition-all duration-200 hover:scale-105">
            <span className="text-white font-semibold text-sm">U</span>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="pt-20">
        {/* Your main page content will go here */}
      </div>

      {/* Enhanced Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
        onQuickSearch={handleQuickSearch}
        currentSearchQuery={localSearchQuery}
      />
    </>
  );
};

// Enhanced Sidebar Component with Search
const Sidebar: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onQuickSearch?: (query: string) => void;
  currentSearchQuery?: string;
}> = ({ isOpen, onClose, onQuickSearch, currentSearchQuery }) => {
  // Menu items with unique IDs
  const menuItems: MenuItem[] = [
    { id: 101, label: 'Home', icon: '🏠', href: '/' },
    { id: 102, label: 'Discover', icon: '🔍', href: '/discover' },
    { id: 103, label: 'playlist', icon: '📋', href: '/playlist' },
    { id: 104, label: 'Genres', icon: '🎵', href: '/genres' },
    { id: 105, label: 'Favorites', icon: '❤️', href: '/favorites' },
    { id: 106, label: 'Recently Played', icon: '🕒', href: '/recent' },
    { id: 107, label: 'Artists', icon: '🎤', href: '/artists' },
    { id: 108, label: 'Albums', icon: '💿', href: '/albums' },
    { id: 109, label: 'Podcasts', icon: '🎙️', href: '/podcasts' },
    { id: 110, label: 'Radio', icon: '📻', href: '/radio' }
  ];

  // Playlists with unique IDs (different range than menuItems)
  const playlists: Playlist[] = [
    { id: 201, name: 'Chill Vibes', count: '24 songs', href: '/playlist/chill' },
    { id: 202, name: 'Workout Mix', count: '18 songs', href: '/playlist/workout' },
    { id: 203, name: 'Road Trip', count: '32 songs', href: '/playlist/roadtrip' },
    { id: 204, name: 'Focus Flow', count: '15 songs', href: '/playlist/focus' },
    { id: 205, name: 'Sleepy Time', count: '20 songs', href: '/playlist/sleep' },
    { id: 206, name: 'Party Hits', count: '28 songs', href: '/playlist/party' },
    { id: 207, name: 'Acoustic Sessions', count: '22 songs', href: '/playlist/acoustic' },
    { id: 208, name: 'Jazz Classics', count: '19 songs', href: '/playlist/jazz' },
    { id: 209, name: 'Rock Anthems', count: '25 songs', href: '/playlist/rock' },
    { id: 210, name: 'Electronic Beats', count: '30 songs', href: '/playlist/electronic' },
    { id: 211, name: 'Morning Motivation', count: '20 songs', href: '/playlist/morning' },
    { id: 212, name: 'Evening Relax', count: '18 songs', href: '/playlist/evening' },
    { id: 213, name: 'Road Trip 2024', count: '25 songs', href: '/playlist/roadtrip2024' },
    { id: 214, name: 'Study Focus', count: '22 songs', href: '/playlist/study' },
    { id: 215, name: 'Gym Power', count: '20 songs', href: '/playlist/gym' }
  ];

  const quickSearches = [
    { id: 301, term: 'pop', label: 'Pop Hits' },
    { id: 302, term: 'rock', label: 'Rock Classics' },
    { id: 303, term: 'hip hop', label: 'Hip Hop' },
    { id: 304, term: 'jazz', label: 'Jazz' },
    { id: 305, term: 'electronic', label: 'Electronic' },
    { id: 306, term: 'bollywood', label: 'Bollywood' },
    { id: 307, term: 'lofi', label: 'Lofi' },
    { id: 308, term: 'chill', label: 'Chill' }
  ];

  const handleItemClick = (href: string) => {
    console.log(`Navigating to: ${href}`);
    onClose();
  };

  const handleQuickSearch = (term: string) => {
    if (onQuickSearch) {
      onQuickSearch(term);
    }
  };
     const pathname = usePathname();

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-screen w-80 bg-gray-900/95 backdrop-blur-xl border-r border-gray-700/50 flex flex-col z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
        {/* Sidebar Header */}
        <div className="flex-shrink-0 p-6 border-b border-gray-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <span className="text-xl">🎵</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">SoundScape</h1>
                <p className="text-xs text-emerald-400/80">Premium Music</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-gray-700/50 transition-all duration-200"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6 text-gray-400 hover:text-emerald-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Sidebar Search */}
        <div className="flex-shrink-0 p-4 border-b border-gray-700/50">
          <div className="relative">
            <input
              type="text"
              placeholder="Quick search..."
              value={currentSearchQuery || ''}
              onChange={(e) => onQuickSearch?.(e.target.value)}
              className="w-full px-4 py-2 pl-10 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 backdrop-blur-sm transition-all duration-200 text-sm"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Quick Search Tags */}
          <div className="mt-3 flex flex-wrap gap-2">
            {quickSearches.map((search) => (
              <button
                key={`search-${search.id}`}
                onClick={() => handleQuickSearch(search.term)}
                className="px-2 py-1 bg-gray-800/50 hover:bg-emerald-500/20 rounded-lg text-xs text-gray-300 hover:text-emerald-300 transition-all duration-200 border border-gray-600 hover:border-emerald-500/30"
              >
                {search.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Navigation Menu */}
          <nav className="flex-shrink-0 p-4">
            <h3 className="text-sm font-semibold text-emerald-400/80 uppercase tracking-wider mb-3">
              Navigation
            </h3>
            <div className="space-y-1">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={`menu-${item.id}`}
                    href={item.href}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 transition-all duration-200 group text-left ${isActive
                        ? "bg-gray-800 text-white font-semibold"
                        : "hover:bg-gray-800/50 hover:text-white"
                      }`}
                  >
                    <span className="text-lg group-hover:scale-110 transition-transform">
                      {item.icon}
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Playlists Section */}
          <div className="flex-1 flex flex-col min-h-0 border-t border-gray-700/50">
            <div className="flex-shrink-0 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-emerald-400/80 uppercase tracking-wider">
                  Your Playlists
                </h3>
                <button
                  className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 hover:scale-110 transition-all duration-200 flex items-center justify-center"
                  title="Create new playlist"
                >
                  <span className="text-lg">+</span>
                </button>
              </div>
            </div>

            {/* Scrollable Playlists */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pb-4">
              <div className="space-y-1">
                {playlists.map((playlist) => (
                  <button
                    key={`playlist-${playlist.id}`}
                    onClick={() => handleItemClick(playlist.href)}
                    className="w-full flex items-center justify-between p-3 rounded-lg text-gray-400 hover:bg-gray-800/30 hover:text-emerald-300 transition-all duration-200 group text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm group-hover:text-emerald-200 truncate">
                        {playlist.name}
                      </p>
                      <p className="text-xs text-gray-500 group-hover:text-emerald-400/70">
                        {playlist.count}
                      </p>
                    </div>
                    <span className="text-gray-600 group-hover:text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                      ⋯
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Now Playing */}
          <div className="flex-shrink-0 p-4 border-t border-gray-700/50">
            <div className="p-4 bg-gray-800/30 rounded-2xl border border-gray-700/50 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-cyan-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-sm">🎶</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white truncate">Lofi Study Beats</p>
                  <p className="text-xs text-emerald-400/80 truncate">Chillhop Music</p>
                </div>
              </div>
              <div className="w-full bg-gray-700/50 rounded-full h-1.5">
                <div className="bg-gradient-to-r from-emerald-500 to-cyan-600 h-1.5 rounded-full w-1/3 shadow-lg shadow-emerald-500/25"></div>
              </div>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="flex-shrink-0 p-4 border-t border-gray-700/50">
          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800/30 transition-all duration-200 group text-left">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-600 to-cyan-700 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
              <span className="text-white text-sm font-semibold">U</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white group-hover:text-emerald-200 truncate">
                User Profile
              </p>
              <p className="text-xs text-emerald-400/80 group-hover:text-emerald-400">
                Premium Member
              </p>
            </div>
            <span className="text-gray-500 group-hover:text-emerald-400 group-hover:rotate-90 transition-all duration-300 flex-shrink-0">
              ⚙️
            </span>
          </button>
        </div>

        {/* Custom Scrollbar Styles */}
        <style jsx>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(75, 85, 99, 0.1);
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(16, 185, 129, 0.3);
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(16, 185, 129, 0.5);
          }
        `}</style>
      </aside>
    </>
  );
};

export default Navbar;