export default function VerificationComplete({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="150" cy="110" r="90" fill="#F0FDF4" opacity="0.8" />
      {/* Shield */}
      <path
        d="M150 40 L215 65 L215 115 Q215 165 150 190 Q85 165 85 115 L85 65 Z"
        fill="#16A34A"
        opacity="0.15"
      />
      <path
        d="M150 50 L205 72 L205 118 Q205 160 150 182 Q95 160 95 118 L95 72 Z"
        fill="#16A34A"
        opacity="0.3"
      />
      <path
        d="M150 60 L195 80 L195 120 Q195 155 150 174 Q105 155 105 120 L105 80 Z"
        fill="#16A34A"
      />
      {/* Checkmark */}
      <path
        d="M128 117 L143 132 L172 103"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sparkles */}
      <circle cx="80" cy="80" r="4" fill="#F5A623" opacity="0.7" />
      <circle cx="220" cy="95" r="3" fill="#F5A623" opacity="0.5" />
      <circle cx="90" cy="155" r="3" fill="#1B4FDB" opacity="0.4" />
      <circle cx="215" cy="150" r="4" fill="#1B4FDB" opacity="0.5" />
    </svg>
  );
}
