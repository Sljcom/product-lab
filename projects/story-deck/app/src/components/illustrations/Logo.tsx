interface LogoProps {
  className?: string;
  showText?: boolean;
}

function Logo({ className = "h-8", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Open book with branching paths SVG */}
      <svg
        viewBox="0 0 40 32"
        className="h-full w-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Book left page */}
        <path
          d="M20 26 C20 26 10 24 4 20 L4 8 C10 12 20 14 20 14 Z"
          fill="#D97706"
          opacity="0.9"
        />
        {/* Book right page */}
        <path
          d="M20 26 C20 26 30 24 36 20 L36 8 C30 12 20 14 20 14 Z"
          fill="#92400E"
          opacity="0.85"
        />
        {/* Book spine */}
        <rect x="19" y="13" width="2" height="14" fill="#1C1008" opacity="0.3" rx="1" />
        {/* Branch stem from book */}
        <line x1="20" y1="13" x2="20" y2="6" stroke="#2D6A4F" strokeWidth="1.5" strokeLinecap="round" />
        {/* Left branch */}
        <line x1="20" y1="8" x2="13" y2="3" stroke="#2D6A4F" strokeWidth="1.5" strokeLinecap="round" />
        {/* Right branch */}
        <line x1="20" y1="8" x2="27" y2="3" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
        {/* Branch dots (leaves/story nodes) */}
        <circle cx="13" cy="3" r="2" fill="#2D6A4F" />
        <circle cx="27" cy="3" r="2" fill="#D97706" />
        <circle cx="20" cy="6" r="1.5" fill="#92400E" />
      </svg>
      {showText && (
        <span
          className="font-display text-lg font-bold text-inkwell tracking-tight"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          StoryDeck
        </span>
      )}
    </div>
  );
}

export default Logo;
