interface GoalReachedProps {
  className?: string;
}

export default function GoalReached({ className }: GoalReachedProps) {
  return (
    <svg
      viewBox="0 0 280 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Jar body */}
      <rect x="95" y="90" width="90" height="80" rx="10" fill="#EEF2FF" />
      <rect x="100" y="95" width="80" height="70" rx="8" fill="#C7D2FE" />
      {/* Jar fill (full) */}
      <rect x="100" y="115" width="80" height="50" rx="0" fill="#6366F1" />
      <rect x="100" y="155" width="80" height="10" rx="0" fill="#4F46E5" />

      {/* Jar neck */}
      <rect x="108" y="78" width="64" height="16" rx="4" fill="#E0E7FF" />
      <rect x="103" y="86" width="74" height="10" rx="3" fill="#C7D2FE" />

      {/* Overflow coins/sparkles bursting out */}
      {/* Coin 1 - top left */}
      <circle cx="110" cy="70" r="9" fill="#F59E0B" />
      <text x="110" y="74" textAnchor="middle" fontSize="9" fill="#fff" fontWeight="bold">$</text>

      {/* Coin 2 - top right */}
      <circle cx="170" cy="65" r="9" fill="#F59E0B" />
      <text x="170" y="69" textAnchor="middle" fontSize="9" fill="#fff" fontWeight="bold">$</text>

      {/* Coin 3 - top center */}
      <circle cx="140" cy="55" r="10" fill="#FBBF24" />
      <text x="140" y="59" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="bold">$</text>

      {/* Sparkle top-left */}
      <path d="M85 55 L87 50 L89 55 L94 57 L89 59 L87 64 L85 59 L80 57 Z" fill="#6366F1" />

      {/* Sparkle top-right */}
      <path d="M185 50 L187 45 L189 50 L194 52 L189 54 L187 59 L185 54 L180 52 Z" fill="#F59E0B" />

      {/* Sparkle small left */}
      <path d="M72 80 L73.5 76 L75 80 L79 81.5 L75 83 L73.5 87 L72 83 L68 81.5 Z" fill="#818CF8" />

      {/* Sparkle small right */}
      <path d="M200 75 L201.5 71 L203 75 L207 76.5 L203 78 L201.5 82 L200 78 L196 76.5 Z" fill="#FBBF24" />

      {/* Check mark circle below */}
      <circle cx="140" cy="160" r="0" fill="none" />

      {/* Success label */}
      <rect x="105" y="175" width="70" height="20" rx="10" fill="#ECFDF5" />
      <circle cx="122" cy="185" r="6" fill="#10B981" />
      <path d="M119 185 L121 187 L125 183" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="133" y="189" fontSize="9" fill="#065F46" fontWeight="600">Goal reached!</text>
    </svg>
  );
}
