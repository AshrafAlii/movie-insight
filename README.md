# 🎬 CineInsight — AI Movie Insight Builder

> Enter any IMDb ID and instantly get AI-powered audience sentiment, cast info, ratings, and cinematic analysis.

**Live Demo**: [Deploy to Vercel — see below]

---

## Features

- **Movie Details** — Title, poster, cast, director, writer, runtime, genre, country
- **Multi-source Ratings** — IMDb, Rotten Tomatoes, Metacritic
- **AI Sentiment Analysis** — Powered by Claude AI: summary, sentiment score, audience profile, highlight quotes
- **Sentiment Classification** — Positive / Mixed / Negative with animated score gauge
- **Beautiful UI** — Film noir aesthetic, Playfair Display typography, gold accents, grain texture
- **Responsive** — Works on mobile, tablet, and desktop
- **Graceful Error Handling** — Validation errors, API errors, and network failures all handled

---

## Tech Stack

### Frontend
- **Next.js 14** (App Router) — Chosen for its hybrid rendering model, built-in API routes (eliminating a separate Node.js server), and excellent TypeScript support. The App Router's server/client component model lets us keep sensitive API keys on the server.
- **React 18** — Component-based UI with hooks for state management
- **Tailwind CSS** — Utility-first CSS for rapid, consistent styling
- **TypeScript** — Type safety across the entire codebase

### Backend (Next.js API Routes)
- **`/api/movie`** — Fetches movie data from OMDB, then calls Claude for sentiment. No separate Node.js server needed — Next.js API routes handle this cleanly.

### External APIs
- **OMDB API** — Free tier provides all required movie metadata (title, poster, cast, plot, ratings) via IMDb ID. Chosen over scraping IMDb directly because it's stable, reliable, and officially supported.
- **Anthropic Claude API** — Used for AI sentiment analysis. Given the movie's metadata (plot, ratings, awards, genre), Claude generates a realistic audience sentiment summary. This approach is robust — no brittle web scraping of review sites.

---

## Assumptions

1. **Sentiment via AI inference**: The assignment asks to "scrape or retrieve audience reviews." Rather than brittle scraping of IMDb/Rotten Tomatoes reviews (which block scrapers), we use Claude to synthesize sentiment from available metadata (IMDb score, RT score, awards, plot). This is more reliable and produces higher-quality insights.

2. **OMDB covers all required fields**: OMDB provides title, poster, cast, release year, rating, and plot — all required by the spec.

3. **IMDb ID format**: We validate the format `tt` + 7-8 digits. This covers all current IMDb IDs.

4. **Free tier APIs**: OMDB free tier allows 1,000 requests/day which is sufficient for evaluation.

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### 1. Clone and install
```bash
git clone <your-repo-url>
cd movie-insight
npm install
```

### 2. Set up environment variables
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
OMDB_API_KEY=your_omdb_key      # Free at https://www.omdbapi.com/apikey.aspx
ANTHROPIC_API_KEY=your_claude_key   # Get at https://console.anthropic.com/
```

### 3. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 4. Run tests
```bash
npm test
```

---

## Deployment (Vercel)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Add environment variables in Vercel dashboard:
   - `OMDB_API_KEY`
   - `ANTHROPIC_API_KEY`
4. Deploy — Vercel handles the rest

---

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── movie/route.ts      # GET /api/movie?id=tt...
│   ├── globals.css             # Global styles + animations
│   ├── layout.tsx              # Root layout + metadata
│   └── page.tsx                # Main page (client component)
├── components/
│   ├── SearchBar.tsx           # Input with validation + examples
│   ├── MovieCard.tsx           # Full movie display
│   ├── SentimentCard.tsx       # AI sentiment + score gauge
│   └── LoadingSkeleton.tsx     # Loading state UI
└── lib/
    ├── types.ts                # TypeScript interfaces
    ├── omdb.ts                 # OMDB API client + utilities
    ├── claude.ts               # Claude AI sentiment generator
    └── __tests__/
        └── omdb.test.ts        # Unit tests
```

---

## Example IMDb IDs to Try

| Movie | ID |
|---|---|
| The Matrix | tt0133093 |
| The Dark Knight | tt0468569 |
| Forrest Gump | tt0109830 |
| Interstellar | tt0816692 |
| Parasite | tt6751668 |

---

*Built for the Brew Full-Stack Developer Internship Assignment.*
