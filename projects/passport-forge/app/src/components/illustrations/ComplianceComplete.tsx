interface ComplianceCompleteProps {
  className?: string;
}

function ComplianceComplete({ className }: ComplianceCompleteProps) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Passport document */}
      <rect x="50" y="30" width="100" height="130" rx="8" stroke="#1B4965" strokeWidth="2" fill="none" />

      {/* Document lines */}
      <line x1="68" y1="60" x2="132" y2="60" stroke="#E5E7EB" strokeWidth="1.5" />
      <line x1="68" y1="72" x2="120" y2="72" stroke="#E5E7EB" strokeWidth="1.5" />
      <line x1="68" y1="84" x2="132" y2="84" stroke="#E5E7EB" strokeWidth="1.5" />
      <line x1="68" y1="96" x2="115" y2="96" stroke="#E5E7EB" strokeWidth="1.5" />
      <line x1="68" y1="108" x2="132" y2="108" stroke="#E5E7EB" strokeWidth="1.5" />
      <line x1="68" y1="120" x2="125" y2="120" stroke="#E5E7EB" strokeWidth="1.5" />

      {/* Green check circle */}
      <circle cx="130" cy="130" r="22" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
      <path
        d="M120 130L127 137L142 122"
        stroke="#059669"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Sparkle elements */}
      <circle cx="80" cy="42" r="2" fill="#CAA53D" opacity="0.6" />
      <circle cx="168" cy="60" r="3" fill="#CAA53D" opacity="0.4" />
      <circle cx="35" cy="80" r="2" fill="#CAA53D" opacity="0.5" />

      {/* Small spark lines */}
      <line x1="160" y1="105" x2="165" y2="100" stroke="#CAA53D" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <line x1="155" y1="100" x2="162" y2="95" stroke="#CAA53D" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      <line x1="165" y1="115" x2="170" y2="108" stroke="#CAA53D" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

export default ComplianceComplete;
