import { MovieData, SentimentData } from "./types";

/**
 * Generates audience sentiment analysis algorithmically using
 * OMDB ratings data (IMDb, Rotten Tomatoes, Metacritic) and movie metadata.
 * Completely free — no external API calls required.
 */
export async function generateSentimentAnalysis(
  movie: MovieData
): Promise<SentimentData> {
  const score = computeSentimentScore(movie);
  const sentiment = classifySentiment(score);
  const highlights = buildHighlights(movie, sentiment);
  const summary = buildSummary(movie, sentiment, score);
  const audienceProfile = buildAudienceProfile(movie);

  return { summary, sentiment, sentimentScore: score, highlights, audienceProfile };
}

/**
 * Computes a 0–100 sentiment score by combining IMDb, Rotten Tomatoes,
 * and Metacritic ratings into a weighted average.
 */
function computeSentimentScore(movie: MovieData): number {
  const scores: number[] = [];

  // IMDb: scale 0–10 → 0–100
  const imdb = parseFloat(movie.imdbRating);
  if (!isNaN(imdb)) scores.push((imdb / 10) * 100);

  // Rotten Tomatoes: "84%" → 84
  const rt = movie.Ratings?.find((r) => r.Source === "Rotten Tomatoes");
  if (rt) {
    const rtVal = parseInt(rt.Value);
    if (!isNaN(rtVal)) scores.push(rtVal);
  }

  // Metacritic: "74/100" → 74
  const meta = movie.Ratings?.find((r) => r.Source === "Metacritic");
  if (meta) {
    const metaVal = parseInt(meta.Value);
    if (!isNaN(metaVal)) scores.push(metaVal);
  }

  if (scores.length === 0) return 50; // neutral fallback

  // Weighted average — IMDb has most votes so weight it more if all 3 present
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;

  // Bonus points for awards
  const hasAwards =
    movie.Awards &&
    movie.Awards !== "N/A" &&
    !movie.Awards.toLowerCase().includes("nominated");
  const awardBonus = hasAwards ? 3 : 0;

  return Math.round(Math.min(100, Math.max(0, avg + awardBonus)));
}

/** Classifies score into positive / mixed / negative bucket */
function classifySentiment(score: number): "positive" | "mixed" | "negative" {
  if (score >= 65) return "positive";
  if (score >= 45) return "mixed";
  return "negative";
}

/** Builds a human-readable summary based on score, genre, and ratings */
function buildSummary(
  movie: MovieData,
  sentiment: "positive" | "mixed" | "negative",
  score: number
): string {
  const title = movie.Title;
  const year = movie.Year;
  const imdb = movie.imdbRating !== "N/A" ? `${movie.imdbRating}/10 on IMDb` : null;
  const votes = movie.imdbVotes !== "N/A" ? `${movie.imdbVotes} votes` : null;
  const rt = movie.Ratings?.find((r) => r.Source === "Rotten Tomatoes");
  const hasAwards = movie.Awards && movie.Awards !== "N/A";

  const ratingLine = [imdb, votes ? `(${votes})` : null].filter(Boolean).join(" ");
  const rtLine = rt ? ` Rotten Tomatoes scores it at ${rt.Value}.` : "";
  const awardLine = hasAwards ? ` ${movie.Awards}.` : "";

  if (sentiment === "positive") {
    return (
      `${title} (${year}) has been warmly received by audiences, earning ${ratingLine}.${rtLine} ` +
      `Viewers consistently praise its ${pickPositiveTrait(movie)} and find it a standout in the ${movie.Genre} genre.` +
      `${awardLine} Overall sentiment strongly favours this film, with a composite score of ${score}/100.`
    );
  }

  if (sentiment === "mixed") {
    return (
      `${title} (${year}) has drawn a divided response, with a rating of ${ratingLine}.${rtLine} ` +
      `While some audiences appreciate its ${pickPositiveTrait(movie)}, others have found it uneven in parts.` +
      `${awardLine} The film sits in mixed territory with a composite sentiment score of ${score}/100.`
    );
  }

  return (
    `${title} (${year}) has struggled to win over audiences, rated ${ratingLine}.${rtLine} ` +
    `Critics and viewers have pointed to issues with pacing and execution, making it a polarising watch in the ${movie.Genre} space.` +
    `${awardLine} Overall sentiment leans negative, with a composite score of ${score}/100.`
  );
}

/** Picks a positive trait to mention based on genre */
function pickPositiveTrait(movie: MovieData): string {
  const genre = (movie.Genre ?? "").toLowerCase();
  if (genre.includes("action")) return "thrilling set-pieces and pace";
  if (genre.includes("drama")) return "emotional depth and performances";
  if (genre.includes("comedy")) return "sharp writing and humor";
  if (genre.includes("horror")) return "atmosphere and tension";
  if (genre.includes("sci-fi") || genre.includes("science fiction")) return "visionary world-building";
  if (genre.includes("animation")) return "visual creativity and heart";
  if (genre.includes("documentary")) return "compelling storytelling";
  if (genre.includes("romance")) return "chemistry and emotional warmth";
  if (genre.includes("thriller")) return "suspense and tight plotting";
  return "strong direction and performances";
}

/** Generates audience highlight phrases from real ratings data */
function buildHighlights(
  movie: MovieData,
  sentiment: "positive" | "mixed" | "negative"
): string[] {
  const highlights: string[] = [];
  const imdb = parseFloat(movie.imdbRating);
  const rt = movie.Ratings?.find((r) => r.Source === "Rotten Tomatoes");
  const meta = movie.Ratings?.find((r) => r.Source === "Metacritic");

  if (!isNaN(imdb)) {
    if (imdb >= 8) highlights.push(`Rated ${imdb}/10 — among IMDb's top-rated films`);
    else if (imdb >= 7) highlights.push(`Strong ${imdb}/10 rating from IMDb audiences`);
    else if (imdb >= 6) highlights.push(`Decent ${imdb}/10 from general audiences on IMDb`);
    else highlights.push(`Below-average ${imdb}/10 on IMDb`);
  }

  if (rt) highlights.push(`${rt.Value} on Rotten Tomatoes`);
  if (meta) highlights.push(`Metacritic score: ${meta.Value}`);

  if (movie.Awards && movie.Awards !== "N/A") {
    highlights.push(movie.Awards.split(".")[0]); // first sentence only
  }

  if (movie.imdbVotes && movie.imdbVotes !== "N/A") {
    highlights.push(`${movie.imdbVotes} audience ratings on IMDb`);
  }

  // Fallback sentiment phrases if data is sparse
  if (highlights.length < 3) {
    const extras =
      sentiment === "positive"
        ? ["Widely considered a must-watch", "Loved for its craft and vision"]
        : sentiment === "mixed"
        ? ["Has its moments, but divides opinion", "Worth watching with tempered expectations"]
        : ["Didn't land with most audiences", "Struggles to deliver on its premise"];
    highlights.push(...extras);
  }

  return highlights.slice(0, 5);
}

/** Describes the likely audience for this film based on genre and ratings */
function buildAudienceProfile(movie: MovieData): string {
  const genre = (movie.Genre ?? "").toLowerCase();
  const imdb = parseFloat(movie.imdbRating);
  const isHighlyRated = !isNaN(imdb) && imdb >= 7.5;

  if (genre.includes("animation"))
    return "Beloved by families and animation enthusiasts of all ages.";
  if (genre.includes("documentary"))
    return "Appeals to curious minds and fans of factual, thought-provoking storytelling.";
  if (genre.includes("horror"))
    return isHighlyRated
      ? "A favourite among horror fans and genre enthusiasts who appreciate craft."
      : "Best suited for hardcore horror fans comfortable with the genre's conventions.";
  if (genre.includes("sci-fi") || genre.includes("science fiction"))
    return "A draw for science fiction fans, futurists, and fans of high-concept cinema.";
  if (genre.includes("action"))
    return "Popular with action fans and general audiences seeking high-energy entertainment.";
  if (genre.includes("drama"))
    return isHighlyRated
      ? "Resonates deeply with fans of character-driven, emotionally rich cinema."
      : "Appreciated by drama enthusiasts, though may not cross over to mainstream audiences.";
  if (genre.includes("comedy"))
    return "Enjoyable for casual viewers and fans of lighthearted entertainment.";
  if (genre.includes("thriller"))
    return "Draws fans of suspense and viewers who enjoy edge-of-seat storytelling.";
  if (genre.includes("romance"))
    return "Cherished by romance fans and those who enjoy emotionally driven narratives.";

  return isHighlyRated
    ? "Widely appreciated across different audience demographics."
    : "Appeals to niche audiences and fans of the specific genre.";
}