interface HeroIllustrationProps {
  className?: string;
}

function HeroIllustration({ className = "" }: HeroIllustrationProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Parent and child creating a story together over an open book"
    >
      {/* Background glow */}
      <ellipse cx="240" cy="280" rx="180" ry="50" fill="#FDE68A" opacity="0.3" />

      {/* Open book */}
      <path d="M80 230 C80 230 160 210 240 220 C320 210 400 230 400 230 L400 280 C400 280 320 260 240 270 C160 260 80 280 80 280 Z"
        fill="#FAF0D0" stroke="#E8D5B7" strokeWidth="2" />
      {/* Book spine */}
      <rect x="237" y="218" width="6" height="62" fill="#E8D5B7" rx="2" />
      {/* Left page lines */}
      <line x1="110" y1="240" x2="225" y2="237" stroke="#D97706" strokeWidth="1" opacity="0.4" />
      <line x1="110" y1="250" x2="225" y2="247" stroke="#D97706" strokeWidth="1" opacity="0.4" />
      <line x1="110" y1="260" x2="225" y2="257" stroke="#D97706" strokeWidth="1" opacity="0.4" />
      <line x1="110" y1="270" x2="225" y2="267" stroke="#D97706" strokeWidth="1" opacity="0.4" />
      {/* Right page lines */}
      <line x1="255" y1="237" x2="370" y2="240" stroke="#D97706" strokeWidth="1" opacity="0.4" />
      <line x1="255" y1="247" x2="370" y2="250" stroke="#D97706" strokeWidth="1" opacity="0.4" />
      <line x1="255" y1="257" x2="370" y2="260" stroke="#D97706" strokeWidth="1" opacity="0.4" />
      <line x1="255" y1="267" x2="370" y2="270" stroke="#D97706" strokeWidth="1" opacity="0.4" />

      {/* Story elements floating from the book */}
      {/* Little dragon */}
      <g transform="translate(200, 150)">
        <ellipse cx="0" cy="8" rx="18" ry="12" fill="#2D6A4F" />
        <circle cx="0" cy="-2" r="10" fill="#52B788" />
        <circle cx="-3" cy="-4" r="3" fill="#D97706" />
        <circle cx="3" cy="-4" r="3" fill="#D97706" />
        {/* Wings */}
        <path d="M-18 2 L-10 -5 L-8 8 Z" fill="#1E3A5F" opacity="0.7" />
        <path d="M18 2 L10 -5 L8 8 Z" fill="#1E3A5F" opacity="0.7" />
      </g>

      {/* Stars */}
      <circle cx="300" cy="120" r="3" fill="#D97706" opacity="0.8" />
      <circle cx="320" cy="100" r="2" fill="#D97706" opacity="0.6" />
      <circle cx="310" cy="85" r="4" fill="#92400E" opacity="0.7" />
      <circle cx="170" cy="110" r="3" fill="#2D6A4F" opacity="0.8" />
      <circle cx="155" cy="90" r="2" fill="#2D6A4F" opacity="0.6" />

      {/* Castle silhouette (far right of book area) */}
      <g transform="translate(330, 155)" opacity="0.6">
        <rect x="0" y="20" width="30" height="30" fill="#1E3A5F" />
        <rect x="5" y="10" width="8" height="15" fill="#1E3A5F" />
        <rect x="17" y="10" width="8" height="15" fill="#1E3A5F" />
        <rect x="11" y="5" width="8" height="10" fill="#1E3A5F" />
        <rect x="3" y="6" width="3" height="3" fill="#FDF6E3" opacity="0.8" />
        <rect x="7" y="6" width="3" height="3" fill="#FDF6E3" opacity="0.8" />
      </g>

      {/* Adult figure (parent) - left */}
      <g transform="translate(120, 160)">
        {/* Body */}
        <rect x="-15" y="20" width="30" height="55" rx="8" fill="#92400E" />
        {/* Head */}
        <circle cx="0" cy="10" r="20" fill="#D97706" />
        {/* Hair */}
        <path d="M-18 5 C-18 -10 18 -10 18 5" fill="#6B4226" />
        {/* Face details */}
        <circle cx="-5" cy="8" r="3" fill="#6B4226" />
        <circle cx="5" cy="8" r="3" fill="#6B4226" />
        <path d="M-5 17 Q0 21 5 17" stroke="#6B4226" strokeWidth="1.5" strokeLinecap="round" />
        {/* Arms */}
        <path d="M-15 30 L-30 55 Q-32 60 -28 62 L-12 40 Z" fill="#92400E" />
        <path d="M15 30 L35 55 Q37 60 33 62 L18 40 Z" fill="#92400E" />
        {/* Pointing at book */}
        <path d="M33 62 L50 72" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Child figure - right, leaning in */}
      <g transform="translate(350, 175)">
        {/* Body */}
        <rect x="-12" y="15" width="24" height="45" rx="7" fill="#2D6A4F" />
        {/* Head */}
        <circle cx="0" cy="6" r="16" fill="#D97706" />
        {/* Hair (pigtails) */}
        <path d="M-15 2 C-15 -8 15 -8 15 2" fill="#1C1008" />
        <circle cx="-17" cy="-2" r="5" fill="#1C1008" />
        <circle cx="17" cy="-2" r="5" fill="#1C1008" />
        {/* Face details */}
        <circle cx="-4" cy="4" r="2.5" fill="#6B4226" />
        <circle cx="4" cy="4" r="2.5" fill="#6B4226" />
        <path d="M-4 12 Q0 16 4 12" stroke="#6B4226" strokeWidth="1.5" strokeLinecap="round" />
        {/* Arms reaching for book */}
        <path d="M-12 25 L-35 55 Q-38 58 -34 61 L-10 35 Z" fill="#2D6A4F" />
        <path d="M12 25 L20 45" stroke="#2D6A4F" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Magical glow from book */}
      <ellipse cx="240" cy="225" rx="80" ry="15" fill="#FDE68A" opacity="0.4" />
    </svg>
  );
}

export default HeroIllustration;
