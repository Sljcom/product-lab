interface EmptyDashboardProps {
  className?: string;
}

function EmptyDashboard({ className }: EmptyDashboardProps) {
  return (
    <svg viewBox="0 0 300 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Worktable */}
      <rect x="60" y="160" width="180" height="6" rx="3" stroke="#1B4965" strokeWidth="2" fill="none" />
      <line x1="80" y1="166" x2="80" y2="200" stroke="#1B4965" strokeWidth="2" />
      <line x1="220" y1="166" x2="220" y2="200" stroke="#1B4965" strokeWidth="2" />

      {/* Person (artisan) */}
      <circle cx="150" cy="100" r="18" stroke="#1B4965" strokeWidth="2" fill="none" />
      <path d="M150 118V150" stroke="#1B4965" strokeWidth="2" />
      <path d="M130 135L150 125L170 135" stroke="#1B4965" strokeWidth="2" fill="none" />

      {/* Floating passport outlines */}
      <g opacity="0.3">
        <rect x="40" y="40" width="40" height="55" rx="4" stroke="#62B6CB" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
        <line x1="48" y1="55" x2="72" y2="55" stroke="#62B6CB" strokeWidth="1" />
        <line x1="48" y1="62" x2="68" y2="62" stroke="#62B6CB" strokeWidth="1" />
        <line x1="48" y1="69" x2="72" y2="69" stroke="#62B6CB" strokeWidth="1" />
      </g>

      <g opacity="0.3">
        <rect x="220" y="30" width="40" height="55" rx="4" stroke="#62B6CB" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
        <line x1="228" y1="45" x2="252" y2="45" stroke="#62B6CB" strokeWidth="1" />
        <line x1="228" y1="52" x2="248" y2="52" stroke="#62B6CB" strokeWidth="1" />
        <line x1="228" y1="59" x2="252" y2="59" stroke="#62B6CB" strokeWidth="1" />
      </g>

      <g opacity="0.2">
        <rect x="190" y="70" width="35" height="48" rx="4" stroke="#CAA53D" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
        <line x1="197" y1="82" x2="218" y2="82" stroke="#CAA53D" strokeWidth="1" />
        <line x1="197" y1="88" x2="215" y2="88" stroke="#CAA53D" strokeWidth="1" />
      </g>

      {/* Small decorative dots */}
      <circle cx="100" cy="50" r="2" fill="#CAA53D" opacity="0.4" />
      <circle cx="200" cy="45" r="2" fill="#62B6CB" opacity="0.4" />
      <circle cx="130" cy="35" r="1.5" fill="#CAA53D" opacity="0.3" />
    </svg>
  );
}

export default EmptyDashboard;
