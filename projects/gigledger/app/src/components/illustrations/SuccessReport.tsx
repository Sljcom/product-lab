export function SuccessReport({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Document */}
      <rect x="40" y="20" width="120" height="150" rx="8" fill="#F5F5F5"/>
      <rect x="40" y="20" width="120" height="150" rx="8" stroke="#E8E8E8" strokeWidth="1.5"/>
      {/* Page fold */}
      <path d="M140 20 L160 40 L140 40 Z" fill="#E8E8E8"/>
      <path d="M140 20 L160 40 L140 40" stroke="#E8E8E8" strokeWidth="1.5"/>
      {/* GigLedger label */}
      <rect x="55" y="35" width="70" height="8" rx="4" fill="#DCF0E6"/>
      {/* Lines */}
      <rect x="55" y="55" width="90" height="5" rx="2.5" fill="#E8E8E8"/>
      <rect x="55" y="67" width="80" height="5" rx="2.5" fill="#E8E8E8"/>
      <rect x="55" y="79" width="90" height="5" rx="2.5" fill="#E8E8E8"/>
      <rect x="55" y="91" width="60" height="5" rx="2.5" fill="#E8E8E8"/>
      {/* Number row */}
      <rect x="55" y="110" width="50" height="5" rx="2.5" fill="#A8D5BC"/>
      <rect x="120" y="110" width="25" height="5" rx="2.5" fill="#A8D5BC"/>
      {/* Big checkmark circle */}
      <circle cx="100" cy="155" r="28" fill="#3D9A73"/>
      <path d="M88 155 L96 163 L114 145" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Sparkles */}
      <path d="M145 60 L147 56 L149 60 L153 62 L149 64 L147 68 L145 64 L141 62Z" fill="#E07B39" opacity="0.7"/>
      <path d="M52 130 L53.5 127 L55 130 L58 131.5 L55 133 L53.5 136 L52 133 L49 131.5Z" fill="#3D9A73" opacity="0.5"/>
    </svg>
  );
}
