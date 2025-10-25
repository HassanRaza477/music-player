// lib/itunes-api.ts
import axios from 'axios';

export interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  duration: number;
  album: string;
  genre: string;
  playCount: number;
  rating: number;
  audioUrl: string;
  price?: string;
  releaseDate?: string;
}

interface iTunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
  trackTimeMillis: number;
  collectionName: string;
  primaryGenreName: string;
  previewUrl: string;
  trackPrice?: number;
  releaseDate?: string;
  trackCount?: number;
}

interface iTunesResponse {
  resultCount: number;
  results: iTunesTrack[];
}

class iTunesAPI {
  private baseURL = 'https://itunes.apple.com/search';

 async searchSongs(query: string, limit: number = 25): Promise<Song[]> {
  try {
    const response = await axios.get<iTunesResponse>(this.baseURL, {
      params: {
        term: query,
        media: 'music',
        entity: 'song',
        limit: limit,
        country: 'US'
      },
      timeout: 10000
    });

    console.log(`iTunes API search for "${query}":`, response.data.resultCount, 'results');

    if (response.data.resultCount > 0) {
      // Remove duplicates based on trackId
      const uniqueTracks = response.data.results.filter((track, index, self) =>
        index === self.findIndex(t => t.trackId === track.trackId)
      );

      return uniqueTracks
        .filter(track => track.previewUrl)
        .map(track => this.mapITunesTrackToSong(track));
    }

    return [];
  } catch (error) {
    console.error('Error searching iTunes API:', error);
    throw new Error('Failed to search songs');
  }
}

  async getPopularSongs(limit: number = 25): Promise<Song[]> {
    try {
      // Search for popular artists to get trending songs
      const popularArtists = ['taylor swift', 'drake', 'bad bunny', 'the weeknd', 'ed sheeran'];
      const randomArtist = popularArtists[Math.floor(Math.random() * popularArtists.length)];
      
      const response = await axios.get<iTunesResponse>(this.baseURL, {
        params: {
          term: randomArtist,
          media: 'music',
          entity: 'song',
          limit: limit,
          country: 'US'
        },
        timeout: 10000
      });

      if (response.data.resultCount > 0) {
        return response.data.results
          .filter(track => track.previewUrl)
          .map(track => this.mapITunesTrackToSong(track));
      }

      return [];
    } catch (error) {
      console.error('Error fetching popular songs:', error);
      throw new Error('Failed to fetch popular songs');
    }
  }

  async getFeaturedSongs(limit: number = 15): Promise<Song[]> {
    try {
      // Get featured songs by searching for current hits
      const featuredTerms = ['top hits', 'chart', 'new release', 'popular'];
      const randomTerm = featuredTerms[Math.floor(Math.random() * featuredTerms.length)];
      
      const response = await axios.get<iTunesResponse>(this.baseURL, {
        params: {
          term: randomTerm,
          media: 'music',
          entity: 'song',
          limit: limit,
          country: 'US'
        },
        timeout: 10000
      });

      if (response.data.resultCount > 0) {
        return response.data.results
          .filter(track => track.previewUrl)
          .map(track => this.mapITunesTrackToSong(track));
      }

      return [];
    } catch (error) {
      console.error('Error fetching featured songs:', error);
      throw new Error('Failed to fetch featured songs');
    }
  }

  async getSongsByGenre(genre: string, limit: number = 20): Promise<Song[]> {
    try {
      const response = await axios.get<iTunesResponse>(this.baseURL, {
        params: {
          term: genre,
          media: 'music',
          entity: 'song',
          limit: limit,
          country: 'US'
        },
        timeout: 10000
      });

      if (response.data.resultCount > 0) {
        return response.data.results
          .filter(track => track.previewUrl)
          .map(track => this.mapITunesTrackToSong(track));
      }

      return [];
    } catch (error) {
      console.error(`Error fetching ${genre} songs:`, error);
      throw new Error(`Failed to fetch ${genre} songs`);
    }
  }

  private mapITunesTrackToSong(track: iTunesTrack): Song {
  // Convert milliseconds to seconds for duration
  const durationInSeconds = Math.floor(track.trackTimeMillis / 1000);
  
  // Get higher resolution artwork (replace 100x100 with 500x500)
  const highResArtwork = track.artworkUrl100.replace('100x100', '500x500');
  
  // Validate audio URL - sometimes iTunes preview URLs might be problematic
  let audioUrl = track.previewUrl;
  
  // If audio URL is from iTunes, ensure it's properly formatted
  if (audioUrl && audioUrl.includes('itunes.apple.com')) {
    // Add cache busting parameter to avoid caching issues
    audioUrl += (audioUrl.includes('?') ? '&' : '?') + 't=' + Date.now();
  }
    return {
    id: track.trackId.toString(),
    title: track.trackName,
    artist: track.artistName,
    cover: highResArtwork,
    duration: durationInSeconds,
    album: track.collectionName,
    genre: track.primaryGenreName,
    playCount: Math.floor(Math.random() * 1000000),
    rating: Math.floor(Math.random() * 2) + 3,
    audioUrl: audioUrl,
    price: track.trackPrice ? `$${track.trackPrice}` : undefined,
    releaseDate: track.releaseDate
  };
}
}

export const itunesAPI = new iTunesAPI();