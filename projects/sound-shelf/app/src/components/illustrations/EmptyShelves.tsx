function EmptyShelves() {
  return (
    <svg
      viewBox="0 0 240 180"
      className="mx-auto mb-6 w-48 text-slate-700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Bookcase frame */}
      <rect x="20" y="20" width="200" height="145" rx="8" stroke="currentColor" strokeWidth="3" />
      {/* Shelf 1 */}
      <rect x="20" y="75" width="200" height="4" fill="currentColor" />
      {/* Shelf 2 */}
      <rect x="20" y="128" width="200" height="4" fill="currentColor" />
      {/* Center divider */}
      <rect x="118" y="20" width="4" height="145" fill="currentColor" opacity="0.4" />
      {/* Empty shelf indicators - dashed lines */}
      <line x1="40" y1="58" x2="100" y2="58" stroke="currentColor" strokeWidth="2" strokeDasharray="6,4" opacity="0.4" />
      <line x1="140" y1="58" x2="200" y2="58" stroke="currentColor" strokeWidth="2" strokeDasharray="6,4" opacity="0.4" />
      <line x1="40" y1="108" x2="100" y2="108" stroke="currentColor" strokeWidth="2" strokeDasharray="6,4" opacity="0.4" />
      <line x1="140" y1="108" x2="200" y2="108" stroke="currentColor" strokeWidth="2" strokeDasharray="6,4" opacity="0.4" />
      {/* Headphone icon in center */}
      <circle cx="120" cy="155" r="10" fill="#F59E0B" opacity="0.2" />
      <path
        d="M115 155c0-2.76 2.24-5 5-5s5 2.24 5 5"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="113" y="154" width="3" height="4" rx="1" fill="#F59E0B" />
      <rect x="124" y="154" width="3" height="4" rx="1" fill="#F59E0B" />
    </svg>
  );
}

export default EmptyShelves;
