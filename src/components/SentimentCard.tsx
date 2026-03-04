import { SentimentData } from "@/lib/types";

interface SentimentCardProps {
  sentiment: SentimentData;
}

const SENTIMENT_CONFIG = {
  positive: {
    label: "Positive",
    emoji: "✦",
    colorClass: "sentiment-positive",
    barColor: "#4ade80",
    bgGlow: "rgba(74, 222, 128, 0.08)",
  },
  mixed: {
    label: "Mixed",
    emoji: "◈",
    colorClass: "sentiment-mixed",
    barColor: "#fbbf24",
    bgGlow: "rgba(251, 191, 36, 0.08)",
  },
  negative: {
    label: "Negative",
    emoji: "◆",
    colorClass: "sentiment-negative",
    barColor: "#f87171",
    bgGlow: "rgba(248, 113, 113, 0.08)",
  },
};

export default function SentimentCard({ sentiment }: SentimentCardProps) {
  const config = SENTIMENT_CONFIG[sentiment.sentiment];
  const score = Math.max(0, Math.min(100, sentiment.sentimentScore));
  // Gauge arc: 180 degrees half-circle, r=40
  const circumference = Math.PI * 40; // half circle
  const offset = circumference - (score / 100) * circumference;

  return (
    <div
      className="rounded-2xl border border-[#2a2a35] p-6 space-y-5 animate-film-roll"
      style={{ background: `linear-gradient(135deg, #12121a, #0f0f16)`, boxShadow: `0 0 40px ${config.bgGlow}` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: config.bgGlow, border: `1px solid ${config.barColor}30` }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={config.barColor} strokeWidth="2">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#5a5a6a]">AI Audience Sentiment</h3>
            <span className={`text-sm font-medium ${config.colorClass} border rounded-full px-2.5 py-0.5 inline-block mt-0.5`}>
              {config.emoji} {config.label}
            </span>
          </div>
        </div>

        {/* Score gauge */}
        <div className="flex flex-col items-center">
          <svg width="90" height="50" viewBox="0 0 90 50">
            {/* Background arc */}
            <path
              d="M 10 45 A 35 35 0 0 1 80 45"
              fill="none"
              stroke="#2a2a35"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Score arc */}
            <path
              d="M 10 45 A 35 35 0 0 1 80 45"
              fill="none"
              stroke={config.barColor}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${circumference}`}
              strokeDashoffset={`${offset}`}
              style={{ transition: 'stroke-dashoffset 1s ease', transformOrigin: '45px 45px' }}
            />
            <text x="45" y="42" textAnchor="middle" fill={config.barColor} fontSize="14" fontWeight="600">
              {score}
            </text>
          </svg>
          <span className="text-[10px] text-[#5a5a6a] -mt-1 uppercase tracking-wider">Score</span>
        </div>
      </div>

      {/* Summary */}
      <p className="text-[#b0a090] text-sm leading-relaxed">{sentiment.summary}</p>

      {/* Audience profile */}
      <div className="flex items-start gap-2.5 bg-[#1a1a25] rounded-xl px-4 py-3 border border-[#2a2a35]">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" className="mt-0.5 flex-shrink-0">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
        <p className="text-xs text-[#8a8a8a] leading-relaxed">
          <span className="text-[#c9a84c] font-medium">Audience: </span>
          {sentiment.audienceProfile}
        </p>
      </div>

      {/* Highlights */}
      {sentiment.highlights && sentiment.highlights.length > 0 && (
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest text-[#5a5a6a]">Audience Highlights</p>
          <div className="flex flex-wrap gap-2">
            {sentiment.highlights.map((h, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1.5 rounded-lg border border-[#2a2a35] text-[#8a8a8a] italic"
                style={{ background: '#12121a' }}
              >
                &ldquo;{h}&rdquo;
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
