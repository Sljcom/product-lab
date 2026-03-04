export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Central circle — the "group" */}
      <circle cx="140" cy="110" r="55" fill="#4A7C59" opacity="0.12" />
      <circle cx="140" cy="110" r="40" fill="#4A7C59" opacity="0.18" />

      {/* Abstract figures in circle — faceless shapes */}
      {/* Figure 1 — top */}
      <ellipse cx="140" cy="80" rx="10" ry="12" fill="#4A7C59" opacity="0.6" />
      <circle cx="140" cy="66" r="8" fill="#6B9FCC" opacity="0.7" />

      {/* Figure 2 — bottom left */}
      <ellipse cx="112" cy="120" rx="9" ry="11" fill="#4A7C59" opacity="0.5" />
      <circle cx="112" cy="107" r="7" fill="#F5C842" opacity="0.75" />

      {/* Figure 3 — bottom right */}
      <ellipse cx="168" cy="120" rx="9" ry="11" fill="#4A7C59" opacity="0.5" />
      <circle cx="168" cy="107" r="7" fill="#9B89C4" opacity="0.75" />

      {/* Figure 4 — left */}
      <ellipse cx="100" cy="100" rx="8" ry="10" fill="#4A7C59" opacity="0.4" />
      <circle cx="100" cy="88" r="6.5" fill="#E8766A" opacity="0.6" />

      {/* Figure 5 — right */}
      <ellipse cx="180" cy="100" rx="8" ry="10" fill="#4A7C59" opacity="0.4" />
      <circle cx="180" cy="88" r="6.5" fill="#4A7C59" opacity="0.6" />

      {/* "Hands in" center connection */}
      <path d="M126 110 Q140 118 154 110" stroke="#FAF7F2" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />

      {/* Milestone orbit dots */}
      <circle cx="70" cy="55" r="6" fill="#F5C842" opacity="0.8" />
      <circle cx="78" cy="44" r="3" fill="#F5C842" opacity="0.4" />
      <circle cx="210" cy="65" r="5" fill="#6B9FCC" opacity="0.7" />
      <circle cx="220" cy="55" r="2.5" fill="#6B9FCC" opacity="0.4" />
      <circle cx="60" cy="155" r="4" fill="#9B89C4" opacity="0.6" />
      <circle cx="215" cy="155" r="5" fill="#E8766A" opacity="0.5" />

      {/* Streak flame — top right corner, small */}
      <path
        d="M230 30 C228 25 232 20 230 15 C233 20 237 23 235 28 C237 25 239 22 237 18 C242 24 240 32 234 34 C237 34 240 30 238 26 C235 33 230 35 230 30Z"
        fill="#F5C842"
        opacity="0.7"
      />

      {/* Stars / sparkles */}
      <path d="M55 90 L57 84 L59 90 L65 90 L60 94 L62 100 L57 96 L52 100 L54 94 L49 90Z" fill="#F5C842" opacity="0.4" />
      <path d="M220 130 L221 127 L222 130 L225 130 L222.5 132 L223.5 135 L221 133 L218.5 135 L219.5 132 L217 130Z" fill="#4A7C59" opacity="0.5" />
    </svg>
  );
}
