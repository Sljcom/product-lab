export default function SuccessPayment() {
  return (
    <svg width="160" height="140" viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Receipt */}
      <rect x="36" y="24" width="72" height="96" rx="8" fill="white" stroke="#E2DDD9" strokeWidth="1.5" />
      {/* Zigzag bottom */}
      <path d="M36 114 L42 120 L48 114 L54 120 L60 114 L66 120 L72 114 L78 120 L84 114 L90 120 L96 114 L102 120 L108 114" fill="white" stroke="#E2DDD9" strokeWidth="1.5" />
      {/* Content lines */}
      <rect x="46" y="36" width="52" height="5" rx="2.5" fill="#C4BDB8" />
      <rect x="46" y="48" width="38" height="4" rx="2" fill="#E2DDD9" />
      <rect x="46" y="58" width="42" height="4" rx="2" fill="#E2DDD9" />
      <rect x="46" y="68" width="35" height="4" rx="2" fill="#E2DDD9" />
      {/* Divider */}
      <line x1="36" y1="80" x2="108" y2="80" stroke="#E2DDD9" strokeWidth="1" strokeDasharray="3 2" />
      {/* Total amount */}
      <text x="60" y="98" fontSize="14" fill="#2D8C7C" fontFamily="DM Sans" fontWeight="700">PAID</text>
      {/* Big checkmark circle */}
      <circle cx="116" cy="44" r="26" fill="#27AE60" />
      <circle cx="116" cy="44" r="22" fill="#F0FAF8" />
      {/* Checkmark */}
      <path d="M106 44 L113 51 L127 36" stroke="#27AE60" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Paw print on receipt */}
      <ellipse cx="72" cy="108" rx="5" ry="3.5" fill="#9FD3CA" />
      <ellipse cx="64" cy="103" rx="2" ry="2.5" fill="#9FD3CA" />
      <ellipse cx="68" cy="101" rx="1.8" ry="2.2" fill="#9FD3CA" />
      <ellipse cx="76" cy="101" rx="1.8" ry="2.2" fill="#9FD3CA" />
      <ellipse cx="80" cy="103" rx="2" ry="2.5" fill="#9FD3CA" />
    </svg>
  );
}
