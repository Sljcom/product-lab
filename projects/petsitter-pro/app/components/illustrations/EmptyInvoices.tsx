export default function EmptyInvoices() {
  return (
    <svg width="160" height="140" viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Paper stack */}
      <rect x="44" y="38" width="72" height="90" rx="8" fill="#E2DDD9" />
      <rect x="38" y="32" width="72" height="90" rx="8" fill="#F7F4F2" stroke="#C4BDB8" strokeWidth="1.5" />
      {/* Lines */}
      <rect x="50" y="50" width="48" height="5" rx="2.5" fill="#C4BDB8" />
      <rect x="50" y="63" width="38" height="4" rx="2" fill="#E2DDD9" />
      <rect x="50" y="75" width="42" height="4" rx="2" fill="#E2DDD9" />
      <rect x="50" y="87" width="30" height="4" rx="2" fill="#E2DDD9" />
      {/* Divider */}
      <line x1="38" y1="100" x2="110" y2="100" stroke="#C4BDB8" strokeWidth="1.5" />
      {/* Total */}
      <rect x="72" y="106" width="28" height="6" rx="3" fill="#2D8C7C" />
      {/* Dollar coin */}
      <circle cx="112" cy="52" r="20" fill="#E8924A" />
      <circle cx="112" cy="52" r="16" fill="#F9DFC4" />
      <text x="106" y="58" fontSize="16" fill="#E8924A" fontFamily="DM Sans" fontWeight="700">$</text>
      {/* Plus sparkle */}
      <line x1="130" y1="30" x2="130" y2="42" stroke="#2D8C7C" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="124" y1="36" x2="136" y2="36" stroke="#2D8C7C" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
