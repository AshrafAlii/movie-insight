export default function LoadingSkeleton() {
  return (
    <div className="w-full max-w-5xl mx-auto mt-12 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Poster skeleton */}
        <div className="lg:col-span-1">
          <div className="skeleton rounded-2xl aspect-[2/3] w-full max-w-[300px] mx-auto" />
        </div>

        {/* Details skeleton */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <div>
            <div className="skeleton h-10 w-3/4 rounded-lg mb-3" />
            <div className="skeleton h-5 w-1/3 rounded-lg" />
          </div>

          {/* Badges */}
          <div className="flex gap-3">
            {[80, 100, 70].map((w) => (
              <div key={w} className={`skeleton h-8 w-${w === 80 ? '20' : w === 100 ? '24' : '16'} rounded-full`} />
            ))}
          </div>

          {/* Plot */}
          <div className="space-y-2">
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-5/6 rounded" />
            <div className="skeleton h-4 w-4/5 rounded" />
          </div>

          {/* Cast */}
          <div>
            <div className="skeleton h-6 w-24 rounded mb-3" />
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="skeleton h-8 w-28 rounded-full" />
              ))}
            </div>
          </div>

          {/* AI Sentiment box */}
          <div className="skeleton h-40 w-full rounded-2xl" />
        </div>
      </div>

      {/* Loading label */}
      <div className="mt-10 flex items-center justify-center gap-3 text-[#5a5a6a]">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
        <span className="text-sm tracking-wider">Fetching cinematic intelligence…</span>
      </div>
    </div>
  );
}
