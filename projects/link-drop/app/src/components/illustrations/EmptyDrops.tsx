interface EmptyDropsProps {
  className?: string;
}

export function EmptyDrops({ className }: EmptyDropsProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Floating bookmark cards fading into distance */}
      {/* Back card (faded) */}
      <rect
        x="55"
        y="10"
        width="90"
        height="60"
        rx="8"
        fill="#E2E8F0"
        opacity="0.3"
      />
      <rect x="63" y="18" width="50" height="4" rx="2" fill="#94A3B8" opacity="0.3" />
      <rect x="63" y="26" width="35" height="3" rx="1.5" fill="#94A3B8" opacity="0.2" />

      {/* Middle card */}
      <rect
        x="40"
        y="35"
        width="100"
        height="65"
        rx="8"
        fill="#F1F5F9"
        stroke="#E2E8F0"
        strokeWidth="1"
        opacity="0.6"
      />
      <rect x="50" y="45" width="60" height="4" rx="2" fill="#94A3B8" opacity="0.5" />
      <rect x="50" y="53" width="40" height="3" rx="1.5" fill="#94A3B8" opacity="0.4" />
      <circle cx="120" cy="55" r="8" fill="#DBEAFE" opacity="0.5" />

      {/* Front card */}
      <rect
        x="30"
        y="65"
        width="110"
        height="70"
        rx="8"
        fill="white"
        stroke="#E2E8F0"
        strokeWidth="1.5"
      />
      <rect x="42" y="77" width="65" height="5" rx="2.5" fill="#64748B" />
      <rect x="42" y="87" width="45" height="3" rx="1.5" fill="#94A3B8" />
      <rect x="42" y="95" width="55" height="3" rx="1.5" fill="#94A3B8" />
      {/* Blue link icon in card */}
      <circle cx="118" cy="90" r="10" fill="#EFF6FF" />
      <path
        d="M114 92a3 3 0 010-4.24l1.41-1.41a3 3 0 014.24 0"
        stroke="#2563EB"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M122 88a3 3 0 010 4.24l-1.41 1.41a3 3 0 01-4.24 0"
        stroke="#2563EB"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Plus icon */}
      <circle cx="160" cy="120" r="14" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
      <line x1="160" y1="114" x2="160" y2="126" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
      <line x1="154" y1="120" x2="166" y2="120" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
