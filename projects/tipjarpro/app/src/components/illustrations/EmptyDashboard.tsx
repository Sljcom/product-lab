export default function EmptyDashboard({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Empty dashboard illustration"
    >
      {/* Ground */}
      <ellipse cx="120" cy="185" rx="80" ry="10" fill="#E2E8F0" />
      {/* Pot */}
      <path d="M95 165 L100 140 L140 140 L145 165 Z" fill="#94A3B8" />
      <rect x="93" y="135" width="54" height="12" rx="6" fill="#64748B" />
      {/* Stem */}
      <path d="M120 135 C120 120 120 100 120 90" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M120 110 C110 110 100 100 103 90 C110 95 115 105 120 110Z" fill="#10B981" />
      <path d="M120 105 C130 105 140 95 137 85 C130 90 125 100 120 105Z" fill="#34D399" />
      {/* Sprout at top */}
      <circle cx="120" cy="85" r="10" fill="#D1FAE5" />
      <path d="M120 90 L120 80 M116 86 L120 80 L124 86" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
      {/* Coins floating up */}
      <circle cx="90" cy="70" r="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" opacity="0.8" />
      <text x="90" y="75" textAnchor="middle" fill="#D97706" fontSize="10" fontWeight="bold">$</text>
      <circle cx="150" cy="55" r="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" opacity="0.6" />
      <text x="150" y="60" textAnchor="middle" fill="#D97706" fontSize="10" fontWeight="bold">$</text>
      <circle cx="105" cy="40" r="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" opacity="0.4" />
      <text x="105" y="45" textAnchor="middle" fill="#D97706" fontSize="9" fontWeight="bold">$</text>
    </svg>
  );
}
