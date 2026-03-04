import { MovieData } from "./types";

/**
 * Validates that a string looks like a valid IMDb ID (tt followed by 7-8 digits)
 */
export function validateImdbId(id: string): boolean {
  return /^tt\d{7,8}$/.test(id.trim());
}

/**
 * Fetches movie data from the OMDB API using an IMDb ID.
 * Returns MovieData on success or throws on failure.
 */
export async function fetchMovieFromOMDB(imdbId: string): Promise<MovieData> {
  const apiKey = process.env.OMDB_API_KEY;

  if (!apiKey) {
    throw new Error("OMDB_API_KEY is not configured in environment variables.");
  }

  const url = `https://www.omdbapi.com/?i=${encodeURIComponent(imdbId)}&apikey=${apiKey}&plot=full`;

  const res = await fetch(url, { next: { revalidate: 3600 } }); // cache 1 hour

  if (!res.ok) {
    throw new Error(`OMDB API responded with status ${res.status}`);
  }

  const data: MovieData = await res.json();

  if (data.Response === "False") {
    throw new Error(data.Error ?? "Movie not found. Please check the IMDb ID.");
  }

  return data;
}

/**
 * Returns the IMDb rating as a float, or null if unavailable.
 */
export function parseRating(rating: string): number | null {
  const parsed = parseFloat(rating);
  return isNaN(parsed) ? null : parsed;
}

/**
 * Formats the cast list from a comma-separated string into an array.
 */
export function parseCast(actors: string): string[] {
  return actors
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);
}
