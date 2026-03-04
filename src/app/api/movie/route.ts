import { NextRequest, NextResponse } from "next/server";
import { fetchMovieFromOMDB, validateImdbId } from "@/lib/omdb";
import { generateSentimentAnalysis } from "@/lib/claude";

/**
 * GET /api/movie?id=tt0133093
 *
 * Returns movie metadata + AI sentiment analysis for a given IMDb ID.
 * Validates input, fetches OMDB data, then calls Claude for sentiment.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const imdbId = searchParams.get("id")?.trim() ?? "";

  // --- Input Validation ---
  if (!imdbId) {
    return NextResponse.json(
      { error: "Missing IMDb ID. Please provide ?id=tt0000000" },
      { status: 400 }
    );
  }

  if (!validateImdbId(imdbId)) {
    return NextResponse.json(
      {
        error:
          'Invalid IMDb ID format. It should look like "tt0133093" (tt followed by 7-8 digits).',
      },
      { status: 400 }
    );
  }

  try {
    // Step 1: Fetch movie data from OMDB
    const movie = await fetchMovieFromOMDB(imdbId);

    // Step 2: Run sentiment analysis with Claude AI
    const sentiment = await generateSentimentAnalysis(movie);

    return NextResponse.json({ movie, sentiment }, { status: 200 });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "An unexpected error occurred.";

    // Distinguish between "not found" (404) and server errors (500)
    const status = message.toLowerCase().includes("not found") ? 404 : 500;

    return NextResponse.json({ error: message }, { status });
  }
}
