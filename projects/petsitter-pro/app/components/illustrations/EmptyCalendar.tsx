export default function EmptyCalendar() {
  return (
    <svg width="160" height="140" viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Calendar */}
      <rect x="28" y="28" width="104" height="88" rx="10" fill="white" stroke="#E2DDD9" strokeWidth="2" />
      <rect x="28" y="28" width="104" height="32" rx="10" fill="#2D8C7C" />
      <rect x="28" y="48" width="104" height="12" fill="#2D8C7C" />
      {/* Calendar binding dots */}
      <circle cx="52" cy="24" r="5" fill="#1A5C52" />
      <circle cx="80" cy="24" r="5" fill="#1A5C52" />
      <circle cx="108" cy="24" r="5" fill="#1A5C52" />
      {/* Grid lines */}
      <line x1="28" y1="82" x2="132" y2="82" stroke="#F7F4F2" strokeWidth="1" />
      <line x1="28" y1="100" x2="132" y2="100" stroke="#F7F4F2" strokeWidth="1" />
      <line x1="54" y1="60" x2="54" y2="116" stroke="#F7F4F2" strokeWidth="1" />
      <line x1="80" y1="60" x2="80" y2="116" stroke="#F7F4F2" strokeWidth="1" />
      <line x1="106" y1="60" x2="106" y2="116" stroke="#F7F4F2" strokeWidth="1" />
      {/* Dog sitting */}
      <circle cx="80" cy="75" r="16" fill="#9FD3CA" />
      <ellipse cx="80" cy="88" rx="12" ry="9" fill="#9FD3CA" />
      {/* Ears */}
      <ellipse cx="69" cy="68" rx="6" ry="8" fill="#2D8C7C" transform="rotate(-10 69 68)" />
      <ellipse cx="91" cy="68" rx="6" ry="8" fill="#2D8C7C" transform="rotate(10 91 68)" />
      {/* Eyes */}
      <circle cx="75" cy="73" r="2.5" fill="#1C1A18" />
      <circle cx="85" cy="73" r="2.5" fill="#1C1A18" />
      {/* Nose */}
      <ellipse cx="80" cy="78" rx="2.5" ry="1.5" fill="#1C1A18" />
      {/* "?" mark */}
      <text x="116" y="105" fontSize="18" fill="#C4BDB8" fontFamily="DM Sans" fontWeight="700">?</text>
    </svg>
  );
}
