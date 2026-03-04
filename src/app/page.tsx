"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { MovieInsightResponse, ApiError } from "@/lib/types";

type AppState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: MovieInsightResponse }
  | { status: "error"; message: string };

export default function Home() {
  const [state, setState] = useState<AppState>({ status: "idle" });

  async function handleSearch(imdbId: string) {
    setState({ status: "loading" });

    try {
      const res = await fetch(`/api/movie?id=${encodeURIComponent(imdbId)}`);
      const json = await res.json();

      if (!res.ok) {
        const err = json as ApiError;
        setState({ status: "error", message: err.error ?? "Something went wrong." });
        return;
      }

      setState({ status: "success", data: json as MovieInsightResponse });
    } catch {
      setState({
        status: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  }

  return (
    <main className="min-h-screen" style={{ background: 'var(--film-void)' }}>
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #c9a84c, transparent)', filter: 'blur(80px)', transform: 'translate(-50%, -30%)' }} />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #4a5a8a, transparent)', filter: 'blur(80px)', transform: 'translate(50%, 30%)' }} />
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* ── HERO HEADER ── */}
        <header className="text-center mb-14">
          {/* Logomark */}
          <div
            className="inline-flex items-center gap-3 mb-8 animate-fade-up"
            style={{ animationDelay: '0s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #c9a84c, #e8b94f)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#0a0a0a">
                <path d="M2 8v8a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2H4a2 2 0 00-2 2zM4 4h16M8 2v2M16 2v2M8 18v2M16 18v2"/>
                <rect x="7" y="2" width="2" height="3" rx="0.5"/>
                <rect x="15" y="2" width="2" height="3" rx="0.5"/>
                <rect x="7" y="19" width="2" height="3" rx="0.5"/>
                <rect x="15" y="19" width="2" height="3" rx="0.5"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
            <span
              className="text-sm font-medium tracking-[0.3em] uppercase text-[#8a8a8a]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              CineInsight
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] mb-5 animate-fade-up"
            style={{
              fontFamily: 'var(--font-display)',
              animationDelay: '0.1s',
              opacity: 0,
              animationFillMode: 'forwards',
            }}
          >
            <span style={{ color: '#f5ead6' }}>Decode Every</span>
            <br />
            <span className="gold-text italic">Film.</span>
          </h1>

          <p
            className="text-[#8a8a8a] text-lg max-w-lg mx-auto leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}
          >
            Enter any IMDb ID and get instant AI-powered audience sentiment,
            ratings, cast, and cinematic insights.
          </p>
        </header>

        {/* ── SEARCH ── */}
        <SearchBar
          onSearch={handleSearch}
          isLoading={state.status === "loading"}
        />

        {/* ── STATES ── */}
        {state.status === "loading" && <LoadingSkeleton />}

        {state.status === "error" && (
          <div
            className="w-full max-w-xl mx-auto mt-10 rounded-2xl border border-red-900/40 bg-red-950/20 p-6 flex items-start gap-4 animate-fade-in"
            role="alert"
          >
            <div className="w-10 h-10 rounded-xl bg-red-950/50 flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#f87171">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
            </div>
            <div>
              <p className="text-red-400 font-medium mb-1">Couldn&apos;t load movie</p>
              <p className="text-red-500/70 text-sm">{state.message}</p>
            </div>
          </div>
        )}

        {state.status === "success" && (
          <MovieCard movie={state.data.movie} sentiment={state.data.sentiment} />
        )}

        {/* ── IDLE STATE hints ── */}
        {state.status === "idle" && (
          <div className="mt-20 text-center animate-fade-in" style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}>
            <div className="flex flex-col items-center gap-3 text-[#3a3a4a]">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                <rect x="2" y="2" width="20" height="20" rx="2"/>
                <path d="M7 2v20M17 2v20M2 12h20M2 7h5M17 7h5M2 17h5M17 17h5"/>
                <circle cx="12" cy="12" r="2"/>
              </svg>
              <p className="text-sm tracking-widest uppercase">Enter an IMDb ID above to begin</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#1a1a25] mt-16 py-8 text-center">
        <p className="text-[#3a3a4a] text-xs tracking-widest uppercase">
          Powered by OMDB &amp; Claude AI &nbsp;·&nbsp; CineInsight
        </p>
      </footer>
    </main>
  );
}
