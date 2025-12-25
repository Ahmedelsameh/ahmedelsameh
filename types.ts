
export interface MovieItem {
  id: string;
  title: string;
  type: 'movie' | 'series';
  genre: string[];
  description: string;
  rating: number;
  year: string;
  posterUrl: string;
}

export interface UserProfile {
  name: string;
  favorites: string[];
  personalityAnalysis: string;
  preferredGenres: string[];
  recommendations: MovieItem[];
}

export interface PersonalityResponse {
  analysis: string;
  genres: string[];
  recommendations: MovieItem[];
}
