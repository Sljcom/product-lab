interface OnboardingWelcomeProps {
  className?: string;
}

function OnboardingWelcome({ className }: OnboardingWelcomeProps) {
  return (
    <svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background shapes */}
      <circle cx="160" cy="120" r="90" stroke="#62B6CB" strokeWidth="1" opacity="0.15" strokeDasharray="6 4" />
      <circle cx="160" cy="120" r="70" stroke="#1B4965" strokeWidth="1" opacity="0.1" strokeDasharray="4 4" />

      {/* Hands shaping / crafting - abstract representation */}
      {/* Left hand */}
      <path
        d="M95 130C95 130 100 110 110 105C120 100 125 108 125 108"
        stroke="#1B4965"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M95 130C90 135 88 142 92 148C96 154 105 152 110 148"
        stroke="#1B4965"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Right hand */}
      <path
        d="M225 130C225 130 220 110 210 105C200 100 195 108 195 108"
        stroke="#1B4965"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M225 130C230 135 232 142 228 148C224 154 215 152 210 148"
        stroke="#1B4965"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Central passport document being formed */}
      <rect x="130" y="85" width="60" height="80" rx="6" stroke="#1B4965" strokeWidth="2" fill="none" />
      <rect x="130" y="85" width="60" height="80" rx="6" fill="#62B6CB" fillOpacity="0.08" />

      {/* Document content lines */}
      <rect x="140" y="98" width="28" height="3" rx="1.5" fill="#1B4965" opacity="0.6" />
      <rect x="140" y="106" width="40" height="2" rx="1" fill="#62B6CB" opacity="0.4" />
      <rect x="140" y="112" width="36" height="2" rx="1" fill="#62B6CB" opacity="0.4" />
      <rect x="140" y="118" width="40" height="2" rx="1" fill="#62B6CB" opacity="0.4" />

      {/* QR code block */}
      <rect x="140" y="126" width="18" height="18" rx="2" stroke="#1B4965" strokeWidth="1.5" fill="none" opacity="0.5" />
      <rect x="143" y="129" width="4" height="4" rx="0.5" fill="#1B4965" opacity="0.4" />
      <rect x="149" y="129" width="4" height="4" rx="0.5" fill="#1B4965" opacity="0.4" />
      <rect x="143" y="135" width="4" height="4" rx="0.5" fill="#1B4965" opacity="0.4" />
      <rect x="149" y="135" width="4" height="4" rx="0.5" fill="#1B4965" opacity="0.3" />

      {/* Compliance checkmark */}
      <circle cx="175" cy="135" r="8" stroke="#059669" strokeWidth="1.5" fill="none" opacity="0.6" />
      <path d="M171 135L174 138L179 132" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />

      {/* Decorative sparks / craft elements */}
      <circle cx="120" cy="80" r="3" fill="#CAA53D" opacity="0.5" />
      <circle cx="205" cy="82" r="2.5" fill="#CAA53D" opacity="0.4" />
      <circle cx="145" cy="68" r="2" fill="#62B6CB" opacity="0.4" />
      <circle cx="185" cy="72" r="1.5" fill="#CAA53D" opacity="0.3" />

      {/* Spark lines from crafting */}
      <line x1="115" y1="95" x2="125" y2="100" stroke="#CAA53D" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <line x1="200" y1="95" x2="195" y2="100" stroke="#CAA53D" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <line x1="110" y1="100" x2="122" y2="103" stroke="#62B6CB" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
      <line x1="210" y1="100" x2="198" y2="103" stroke="#62B6CB" strokeWidth="1" strokeLinecap="round" opacity="0.3" />

      {/* Bottom decorative waves */}
      <path
        d="M60 195C80 188 100 195 120 190C140 185 160 190 180 188C200 186 220 192 240 188C260 184 280 190 300 188"
        stroke="#62B6CB"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.2"
      />
    </svg>
  );
}

export default OnboardingWelcome;
