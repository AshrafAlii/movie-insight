import Image from "next/image";
import { MovieData, SentimentData } from "@/lib/types";
import { parseCast, parseRating } from "@/lib/omdb";
import SentimentCard from "./SentimentCard";

interface MovieCardProps {
  movie: MovieData;
  sentiment: SentimentData;
}

export default function MovieCard({ movie, sentiment }: MovieCardProps) {
  const cast = parseCast(movie.Actors);
  const imdbRating = parseRating(movie.imdbRating);
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  // Find Rotten Tomatoes rating if available
  const rtRating = movie.Ratings?.find((r) => r.Source === "Rotten Tomatoes");
  const metaRating = movie.Ratings?.find((r) => r.Source === "Metacritic");

  return (
    <div className="w-full max-w-5xl mx-auto mt-12 animate-film-roll">
      {/* Thin gold rule */}
      <div className="h-px w-full mb-10" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c40, transparent)' }} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* ── LEFT COLUMN: Poster ── */}
        <div className="lg:col-span-1 flex flex-col items-center lg:items-start gap-5">
          {/* Poster */}
          <div className="relative w-full max-w-[280px] mx-auto lg:mx-0 rounded-2xl overflow-hidden"
            style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px #2a2a35' }}>
            {hasPoster ? (
              <Image
                src={movie.Poster}
                alt={`${movie.Title} movie poster`}
                width={280}
                height={420}
                className="w-full h-auto object-cover"
                priority
              />
            ) : (
              <div className="w-full aspect-[2/3] bg-[#12121a] flex flex-col items-center justify-center gap-3 text-[#3a3a4a]">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="2" y="2" width="20" height="20" rx="2"/>
                  <path d="M7 2v20M17 2v20M2 12h20M2 7h5M17 7h5M2 17h5M17 17h5"/>
                </svg>
                <span className="text-xs tracking-widest uppercase">No Poster</span>
              </div>
            )}
            {/* Golden overlay shimmer on poster */}
            <div className="absolute inset-0 pointer-events-none" style={{
              background: 'linear-gradient(180deg, transparent 70%, rgba(0,0,0,0.6) 100%)'
            }} />
          </div>

          {/* Ratings block */}
          <div className="w-full max-w-[280px] mx-auto lg:mx-0 bg-[#12121a] rounded-xl border border-[#2a2a35] p-4 space-y-3">
            {imdbRating !== null && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#e8b94f">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span className="text-xs text-[#8a8a8a] uppercase tracking-wider">IMDb</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-semibold text-[#f5ead6]">{imdbRating}</span>
                  <span className="text-xs text-[#5a5a6a]">/10</span>
                </div>
              </div>
            )}
            {rtRating && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#8a8a8a] uppercase tracking-wider">🍅 Rotten Tomatoes</span>
                <span className="text-sm font-medium text-[#f5ead6]">{rtRating.Value}</span>
              </div>
            )}
            {metaRating && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#8a8a8a] uppercase tracking-wider">🎯 Metacritic</span>
                <span className="text-sm font-medium text-[#f5ead6]">{metaRating.Value}</span>
              </div>
            )}
            {movie.imdbVotes && movie.imdbVotes !== "N/A" && (
              <p className="text-[10px] text-[#4a4a5a] text-center border-t border-[#2a2a35] pt-2">
                {movie.imdbVotes} IMDb votes
              </p>
            )}
          </div>
        </div>

        {/* ── RIGHT COLUMN: Details ── */}
        <div className="lg:col-span-2 space-y-7">
          {/* Title + Year */}
          <div>
            <h2
              className="text-4xl lg:text-5xl font-bold leading-tight mb-2"
              style={{ fontFamily: 'var(--font-display)', color: '#f5ead6' }}
            >
              {movie.Title}
            </h2>
            <p className="text-[#8a8a8a] text-sm tracking-wide">
              {movie.Year}
              {movie.Runtime && movie.Runtime !== "N/A" && <> &nbsp;·&nbsp; {movie.Runtime}</>}
              {movie.Rated && movie.Rated !== "N/A" && <> &nbsp;·&nbsp; {movie.Rated}</>}
              {movie.Country && movie.Country !== "N/A" && <> &nbsp;·&nbsp; {movie.Country}</>}
            </p>
          </div>

          {/* Genre badges */}
          {movie.Genre && movie.Genre !== "N/A" && (
            <div className="flex flex-wrap gap-2">
              {movie.Genre.split(",").map((g) => (
                <span
                  key={g}
                  className="px-3 py-1.5 text-xs rounded-full border border-[#c9a84c30] text-[#c9a84c] tracking-wider uppercase"
                  style={{ background: 'rgba(201,168,76,0.06)' }}
                >
                  {g.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Plot */}
          {movie.Plot && movie.Plot !== "N/A" && (
            <div className="space-y-2">
              <h3 className="text-[10px] uppercase tracking-widest text-[#5a5a6a]">Plot</h3>
              <p className="text-[#b0a090] text-sm leading-relaxed">{movie.Plot}</p>
            </div>
          )}

          {/* Director & Writer */}
          <div className="grid grid-cols-2 gap-4">
            {movie.Director && movie.Director !== "N/A" && (
              <div>
                <h3 className="text-[10px] uppercase tracking-widest text-[#5a5a6a] mb-1.5">Director</h3>
                <p className="text-[#d0c0a0] text-sm">{movie.Director}</p>
              </div>
            )}
            {movie.Writer && movie.Writer !== "N/A" && (
              <div>
                <h3 className="text-[10px] uppercase tracking-widest text-[#5a5a6a] mb-1.5">Writer</h3>
                <p className="text-[#d0c0a0] text-sm">{movie.Writer.split(",")[0].replace(/\(.*?\)/g, "").trim()}</p>
              </div>
            )}
          </div>

          {/* Cast */}
          {cast.length > 0 && (
            <div>
              <h3 className="text-[10px] uppercase tracking-widest text-[#5a5a6a] mb-3">Cast</h3>
              <div className="flex flex-wrap gap-2">
                {cast.map((actor) => (
                  <span
                    key={actor}
                    className="px-3.5 py-2 text-sm rounded-xl border border-[#2a2a35] text-[#c0b090] transition-all duration-200 hover:border-[#c9a84c40] hover:text-[#e8b94f]"
                    style={{ background: '#12121a' }}
                  >
                    {actor}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Awards */}
          {movie.Awards && movie.Awards !== "N/A" && (
            <div className="flex items-start gap-3 bg-[#12121a] rounded-xl p-4 border border-[#c9a84c20]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5" className="flex-shrink-0 mt-0.5">
                <path d="M8 21h8M12 17v4M17 3H7l-2 7h14l-2-7zM5 10c0 3.87 3.13 7 7 7s7-3.13 7-7"/>
              </svg>
              <p className="text-sm text-[#b0a080]">{movie.Awards}</p>
            </div>
          )}

          {/* AI Sentiment */}
          <SentimentCard sentiment={sentiment} />
        </div>
      </div>

      {/* Bottom rule */}
      <div className="h-px w-full mt-12" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c20, transparent)' }} />
    </div>
  );
}
