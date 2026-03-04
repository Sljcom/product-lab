interface EmptyAnalyticsProps {
  className?: string;
}

export default function EmptyAnalytics({ className }: EmptyAnalyticsProps) {
  return (
    <svg
      viewBox="0 0 280 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Telescope body */}
      <rect x="100" y="80" width="100" height="28" rx="8" fill="#E2E8F0" transform="rotate(-15 100 80)" />
      <rect x="104" y="84" width="90" height="20" rx="6" fill="#CBD5E1" transform="rotate(-15 104 84)" />
      {/* Telescope lens (big end) */}
      <ellipse cx="185" cy="68" rx="16" ry="16" fill="#EEF2FF" />
      <ellipse cx="185" cy="68" rx="12" ry="12" fill="#C7D2FE" />
      <ellipse cx="185" cy="68" rx="8" ry="8" fill="#818CF8" />
      <ellipse cx="185" cy="68" rx="3" ry="3" fill="#4F46E5" />
      {/* Lens reflection */}
      <ellipse cx="182" cy="65" rx="2" ry="2" fill="white" opacity="0.6" />

      {/* Telescope eye end (small) */}
      <ellipse cx="100" cy="97" rx="7" ry="7" fill="#94A3B8" />
      <ellipse cx="100" cy="97" rx="4" ry="4" fill="#64748B" />

      {/* Tripod */}
      <line x1="112" y1="112" x2="95" y2="155" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <line x1="128" y1="112" x2="140" y2="155" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <line x1="120" y1="112" x2="118" y2="155" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

      {/* Chart in the "view" of the telescope — blank */}
      <rect x="180" y="100" width="70" height="55" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
      {/* Blank chart bars (placeholder) */}
      <rect x="192" y="130" width="8" height="18" rx="2" fill="#E2E8F0" />
      <rect x="205" y="120" width="8" height="28" rx="2" fill="#E2E8F0" />
      <rect x="218" y="125" width="8" height="23" rx="2" fill="#E2E8F0" />
      <rect x="231" y="115" width="8" height="33" rx="2" fill="#E2E8F0" />
      {/* Question mark */}
      <text x="215" y="115" textAnchor="middle" fontSize="12" fill="#94A3B8" fontWeight="600">?</text>

      {/* Stars (in sky) */}
      <circle cx="60" cy="40" r="2" fill="#818CF8" />
      <circle cx="80" cy="25" r="1.5" fill="#A5B4FC" />
      <circle cx="50" cy="60" r="1" fill="#C7D2FE" />
      <circle cx="220" cy="35" r="1.5" fill="#818CF8" />
      <circle cx="240" cy="55" r="1" fill="#A5B4FC" />
    </svg>
  );
}
