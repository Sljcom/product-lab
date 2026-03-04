interface PrivacyShieldProps {
  className?: string;
}

export default function PrivacyShield({ className }: PrivacyShieldProps) {
  return (
    <svg
      width="300"
      height="240"
      viewBox="0 0 300 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Privacy shield illustration"
    >
      {/* Shield body */}
      <path
        d="M150 15L60 55v70c0 55 38 95 90 110 52-15 90-55 90-110V55L150 15z"
        fill="#4338CA"
        opacity="0.15"
      />
      <path
        d="M150 15L60 55v70c0 55 38 95 90 110 52-15 90-55 90-110V55L150 15z"
        stroke="#4338CA"
        strokeWidth="3"
        fill="none"
      />
      {/* Lock body */}
      <rect x="127" y="115" width="46" height="38" rx="6" fill="#F59E0B" opacity="0.9" />
      {/* Lock shackle */}
      <path
        d="M136 115V100a14 14 0 1 1 28 0v15"
        stroke="#4338CA"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Keyhole */}
      <circle cx="150" cy="130" r="5" fill="white" opacity="0.8" />
      <rect x="147" y="133" width="6" height="10" rx="1" fill="white" opacity="0.8" />

      {/* RSS icon - top left */}
      <g transform="translate(70, 65)" opacity="0.5">
        <circle cx="8" cy="20" r="4" fill="#4338CA" />
        <path d="M8 14a10 10 0 0 1 10 10" stroke="#4338CA" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M8 8a16 16 0 0 1 16 16" stroke="#4338CA" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
      </g>

      {/* Bookmark icon - top right */}
      <g transform="translate(205, 65)" opacity="0.5">
        <path d="M5 5h20a3 3 0 0 1 3 3v24l-13-8-13 8V8a3 3 0 0 1 3-3z"
          stroke="#4338CA" strokeWidth="2" fill="none" />
      </g>

      {/* Clock icon - bottom */}
      <g transform="translate(140, 185)" opacity="0.4">
        <circle cx="10" cy="10" r="10" stroke="#4338CA" strokeWidth="2" fill="none" />
        <line x1="10" y1="10" x2="10" y2="4" stroke="#4338CA" strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="10" x2="15" y2="13" stroke="#4338CA" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
