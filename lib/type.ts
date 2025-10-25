// lib/types.ts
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