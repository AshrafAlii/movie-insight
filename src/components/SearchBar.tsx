"use client";

import { useState, FormEvent } from "react";

interface SearchBarProps {
  onSearch: (imdbId: string) => void;
  isLoading: boolean;
}

// Example IMDb IDs for inspiration
const EXAMPLE_IDS = [
  { id: "tt0133093", label: "The Matrix" },
  { id: "tt0468569", label: "The Dark Knight" },
  { id: "tt0109830", label: "Forrest Gump" },
  { id: "tt0816692", label: "Interstellar" },
];

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  function validateAndSearch(id: string) {
    const trimmed = id.trim();
    if (!trimmed) {
      setError("Please enter an IMDb ID to continue.");
      return;
    }
    if (!/^tt\d{7,8}$/.test(trimmed)) {
      setError('Invalid format. Use: tt followed by 7–8 digits (e.g. tt0133093)');
      return;
    }
    setError("");
    onSearch(trimmed);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    validateAndSearch(value);
  }

  function handleExample(id: string) {
    setValue(id);
    setError("");
    onSearch(id);
  }

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards' }}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="relative group">
          {/* Animated border glow */}
          <div className="absolute -inset-0.5 rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"
            style={{ background: 'linear-gradient(135deg, #c9a84c, #e8b94f, #c9a84c)', filter: 'blur(8px)' }} />

          <div className="relative flex items-center bg-[#12121a] rounded-2xl border border-[#2a2a35] overflow-hidden transition-all duration-300 group-focus-within:border-[#c9a84c40]">
            {/* Film reel icon */}
            <div className="pl-5 pr-3 text-[#c9a84c] flex-shrink-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="12" r="3"/>
                <line x1="12" y1="2" x2="12" y2="5"/>
                <line x1="12" y1="19" x2="12" y2="22"/>
                <line x1="2" y1="12" x2="5" y2="12"/>
                <line x1="19" y1="12" x2="22" y2="12"/>
              </svg>
            </div>

            <input
              type="text"
              value={value}
              onChange={(e) => { setValue(e.target.value); setError(""); }}
              placeholder="Enter IMDb ID — e.g. tt0133093"
              className="flex-1 bg-transparent py-5 pr-4 text-[#f5ead6] placeholder-[#4a4a5a] text-lg font-light tracking-wide focus:outline-none"
              style={{ fontFamily: 'var(--font-body)' }}
              disabled={isLoading}
              aria-label="IMDb movie ID input"
              aria-describedby={error ? "search-error" : undefined}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="m-2 px-7 py-3.5 rounded-xl font-medium text-sm tracking-wider transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2.5 flex-shrink-0"
              style={{
                background: isLoading
                  ? '#2a2a35'
                  : 'linear-gradient(135deg, #c9a84c, #e8b94f)',
                color: isLoading ? '#8a8a8a' : '#0a0a0a',
                fontFamily: 'var(--font-body)',
              }}
              aria-label="Analyze movie"
            >
              {isLoading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-[#8a8a8a] border-t-transparent rounded-full animate-spin" />
                  <span>Analyzing</span>
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.35-4.35"/>
                  </svg>
                  <span>Analyze</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Validation error */}
        {error && (
          <p
            id="search-error"
            className="mt-3 text-sm text-red-400 flex items-center gap-2 animate-fade-in"
            role="alert"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
            {error}
          </p>
        )}
      </form>

      {/* Quick examples */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#5a5a6a] uppercase tracking-widest">Try:</span>
        {EXAMPLE_IDS.map((example) => (
          <button
            key={example.id}
            onClick={() => handleExample(example.id)}
            disabled={isLoading}
            className="px-3 py-1.5 text-xs rounded-lg border border-[#2a2a35] text-[#8a8a8a] hover:border-[#c9a84c60] hover:text-[#c9a84c] transition-all duration-200 disabled:opacity-40"
          >
            {example.label}
          </button>
        ))}
      </div>
    </div>
  );
}
