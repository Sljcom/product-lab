export function TaxReminder({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Calendar */}
      <rect x="20" y="30" width="160" height="130" rx="10" fill="white" stroke="#E8E8E8" strokeWidth="2"/>
      <rect x="20" y="30" width="160" height="45" rx="10" fill="#E07B39"/>
      <rect x="20" y="55" width="160" height="20" fill="#E07B39"/>
      {/* Calendar hooks */}
      <rect x="60" y="20" width="8" height="22" rx="4" fill="#3D3D3D"/>
      <rect x="132" y="20" width="8" height="22" rx="4" fill="#3D3D3D"/>
      {/* Month label */}
      <text x="100" y="60" textAnchor="middle" fill="white" fontSize="14" fontWeight="600" fontFamily="sans-serif">April 15</text>
      {/* Calendar grid - days */}
      <rect x="35" y="90" width="22" height="18" rx="3" fill="#F5F5F5"/>
      <rect x="65" y="90" width="22" height="18" rx="3" fill="#F5F5F5"/>
      <rect x="95" y="90" width="22" height="18" rx="3" fill="#F5F5F5"/>
      <rect x="125" y="90" width="22" height="18" rx="3" fill="#F5F5F5"/>
      <rect x="35" y="116" width="22" height="18" rx="3" fill="#F5F5F5"/>
      <rect x="65" y="116" width="22" height="18" rx="3" fill="#F5F5F5"/>
      {/* Highlighted due date */}
      <rect x="95" y="116" width="22" height="18" rx="3" fill="#FAD5B5" stroke="#E07B39" strokeWidth="2"/>
      <text x="106" y="129" textAnchor="middle" fill="#E07B39" fontSize="11" fontWeight="700" fontFamily="sans-serif">15</text>
      <rect x="125" y="116" width="22" height="18" rx="3" fill="#F5F5F5"/>
      {/* Bell icon */}
      <path d="M100 140 C100 140 92 148 92 154 C92 158 100 160 100 160 C100 160 108 158 108 154 C108 148 100 140 100 140Z" fill="#E07B39" opacity="0.8"/>
      <circle cx="100" cy="138" r="6" fill="#E07B39"/>
      <rect x="97" y="128" width="6" height="14" rx="3" fill="#E07B39"/>
    </svg>
  );
}
