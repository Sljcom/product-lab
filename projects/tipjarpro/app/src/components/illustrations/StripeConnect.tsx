interface StripeConnectProps {
  className?: string;
}

export default function StripeConnect({ className }: StripeConnectProps) {
  return (
    <svg
      viewBox="0 0 280 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Shield body */}
      <path
        d="M140 30 L190 50 L190 105 C190 135 165 160 140 170 C115 160 90 135 90 105 L90 50 Z"
        fill="#EEF2FF"
        stroke="#C7D2FE"
        strokeWidth="2"
      />
      {/* Shield inner */}
      <path
        d="M140 42 L178 59 L178 105 C178 128 160 150 140 158 C120 150 102 128 102 105 L102 59 Z"
        fill="#E0E7FF"
      />

      {/* Bank icon in shield */}
      {/* Building base */}
      <rect x="118" y="115" width="44" height="26" rx="2" fill="#6366F1" />
      {/* Roof/columns */}
      <rect x="115" y="108" width="50" height="10" rx="2" fill="#4F46E5" />
      {/* Triangle roof */}
      <path d="M130 108 L140 95 L150 108 Z" fill="#4F46E5" />
      {/* Columns */}
      <rect x="122" y="115" width="6" height="20" rx="1" fill="#818CF8" />
      <rect x="133" y="115" width="6" height="20" rx="1" fill="#818CF8" />
      <rect x="144" y="115" width="6" height="20" rx="1" fill="#818CF8" />
      {/* Door */}
      <rect x="133" y="128" width="14" height="13" rx="1" fill="#C7D2FE" />

      {/* Check mark */}
      <circle cx="165" cy="80" r="14" fill="#10B981" />
      <path
        d="M158 80 L163 85 L172 75"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Lock icon */}
      <circle cx="115" cy="78" r="14" fill="#6366F1" />
      <rect x="109" y="77" width="12" height="9" rx="2" fill="white" />
      <path
        d="M111 77 L111 74 C111 71.24 113.24 69 116 69 C118.76 69 121 71.24 121 74 L121 77"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="115" cy="81.5" r="1.5" fill="#6366F1" />

      {/* Connection lines */}
      <line x1="129" y1="78" x2="151" y2="78" stroke="#C7D2FE" strokeWidth="1.5" strokeDasharray="3 2" />

      {/* Subtle text label */}
      <rect x="104" y="165" width="72" height="18" rx="9" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="140" y="178" textAnchor="middle" fontSize="8" fill="#64748B" fontWeight="600">Secured by Stripe</text>
    </svg>
  );
}
