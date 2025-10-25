import React from 'react';
import { Song } from '@/lib/type';
import { Play, Heart, MoreHorizontal, Clock } from 'lucide-react';

interface Props {
  song: Song;
  onSelect: (song: Song) => void;
  isPlaying?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: (song: Song) => void;
  showDetails?: boolean;
}

const SongCard: React.FC<Props> = ({
  song,
  onSelect,
  isPlaying = false,
  isFavorite = false,
  onToggleFavorite,
  showDetails = true
}) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite?.(song);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  const handlePlayClick = (e: React.MouseEvent) => {
  e.stopPropagation();
  console.log('Playing song:', song.title, 'URL:', song.audioUrl);

   setTimeout(() => {
    onSelect(song);
  }, 100);
};
  return (
    <div
      onClick={() => onSelect(song)}
      className="group relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-4 hover:bg-gray-800/60 transition-all duration-300 cursor-pointer border border-gray-700/50 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/10"
    >
      {/* Play Button Overlay */}
      <div  onClick={handlePlayClick} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
        <div className="bg-emerald-500 rounded-full p-3 shadow-2xl shadow-emerald-500/25 transform scale-90 group-hover:scale-100 transition-transform duration-300">
          <Play
            size={24}
            className="text-white ml-0.5"
            fill={isPlaying ? "currentColor" : "none"}
          />
        </div>
      </div>

      {/* Image Container */}
      <div className="relative mb-4 overflow-hidden rounded-xl">
        <img
          src={song.cover}
          alt={song.title}
          className="w-full aspect-square object-cover rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:brightness-75"
        />

        {/* Favorite Button */}
        {onToggleFavorite && (
          <button
            onClick={handleFavoriteClick}
            className="absolute top-2 right-2 p-2 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
          >
            <Heart
              size={18}
              className={isFavorite ? "text-red-500 fill-red-500" : "text-white"}
            />
          </button>
        )}

        {/* Duration Badge */}
        {song.duration && (
          <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded-full backdrop-blur-sm">
            <span className="text-xs text-gray-300 flex items-center gap-1">
              <Clock size={12} />
              {formatDuration(song.duration)}
            </span>
          </div>
        )}
      </div>

      {/* Song Information */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-white truncate text-lg group-hover:text-emerald-200 transition-colors">
              {song.title}
            </h3>
            <p className="text-gray-400 truncate text-sm group-hover:text-gray-300">
              {song.artist}
            </p>
          </div>

          <button className="p-1 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-gray-700/50 transition-all duration-300 flex-shrink-0">
            <MoreHorizontal size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Additional Details */}
        {showDetails && (
          <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-700/50">
            {song.album && (
              <span className="truncate flex-1" title={song.album}>
                {song.album}
              </span>
            )}

            {song.genre && (
              <span className="px-2 py-1 bg-gray-800 rounded-full text-gray-400 flex-shrink-0 ml-2">
                {song.genre}
              </span>
            )}
          </div>
        )}

        {song.price && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-emerald-400 font-semibold">{song.price}</span>
            {song.releaseDate && (
              <span className="text-gray-500">
                {new Date(song.releaseDate).getFullYear()}
              </span>
            )}
          </div>
        )}

        {/* Play Count & Rating */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          {song.playCount && (
            <span>{song.playCount.toLocaleString()} plays</span>
          )}

          {song.rating && (
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full ${i < Math.floor(song.rating!)
                      ? 'bg-yellow-500'
                      : 'bg-gray-600'
                    }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Now Playing Indicator */}
      {isPlaying && (
        <div className="absolute top-4 left-4 w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
      )}

      {/* Gradient Border Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
    </div>
  );
};

export default SongCard;