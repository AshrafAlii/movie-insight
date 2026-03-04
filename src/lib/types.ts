// Core movie data returned from OMDB API
export interface MovieData {
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: Array<{ Source: string; Value: string }>;
  imdbRating: string;
  imdbVotes: string;
  Type: string;
  Response: string;
  Error?: string;
}

// Sentiment analysis result from Claude AI
export interface SentimentData {
  summary: string;
  sentiment: "positive" | "mixed" | "negative";
  sentimentScore: number; // 0-100
  highlights: string[];
  audienceProfile: string;
}

// Combined API response from /api/movie
export interface MovieInsightResponse {
  movie: MovieData;
  sentiment: SentimentData;
}

// Error response shape
export interface ApiError {
  error: string;
}
