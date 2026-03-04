export default function ErrorState({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="150" cy="110" r="90" fill="#FFF5F5" opacity="0.8" />
      {/* Building with cracked window */}
      <rect x="100" y="60" width="100" height="130" rx="4" fill="#F0F2F5" stroke="#E2E6EC" strokeWidth="2" />
      <rect x="115" y="45" width="70" height="145" rx="3" fill="white" stroke="#E2E6EC" strokeWidth="1.5" />
      {/* Normal window */}
      <rect x="125" y="80" width="20" height="16" rx="2" fill="#EBF0FF" stroke="#E2E6EC" strokeWidth="1" />
      {/* Cracked window */}
      <rect x="155" y="80" width="20" height="16" rx="2" fill="#EBF0FF" stroke="#E2E6EC" strokeWidth="1" />
      <path d="M165 80 L160 90 L168 90 L163 96" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
      {/* Broken window at center */}
      <rect x="125" y="112" width="50" height="32" rx="2" fill="#FFF5F5" stroke="#DC2626" strokeWidth="1.5" />
      <path d="M125 112 L150 144" stroke="#DC2626" strokeWidth="2" />
      <path d="M175 112 L150 144" stroke="#DC2626" strokeWidth="2" />
      <path d="M125 128 L175 128" stroke="#DC2626" strokeWidth="1.5" opacity="0.5" />
      {/* Door */}
      <rect x="138" y="162" width="24" height="28" rx="2" fill="#E2E6EC" />
      {/* Warning triangle */}
      <path d="M150 28 L168 55 L132 55 Z" fill="#F5A623" />
      <text x="150" y="50" textAnchor="middle" fontFamily="DM Sans, system-ui" fontWeight="700" fontSize="16" fill="white">!</text>
      {/* Ground */}
      <line x1="75" y1="190" x2="225" y2="190" stroke="#E2E6EC" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
