export default function NotFoundIllustration() {
  return (
    <svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Shadow */}
      <ellipse cx="100" cy="152" rx="52" ry="6" fill="#E2DDD9" />
      {/* Dog body */}
      <ellipse cx="100" cy="115" rx="34" ry="28" fill="#9FD3CA" />
      {/* Dog head */}
      <circle cx="100" cy="80" r="24" fill="#9FD3CA" />
      {/* Ears */}
      <ellipse cx="78" cy="70" rx="11" ry="15" fill="#2D8C7C" transform="rotate(-15 78 70)" />
      <ellipse cx="122" cy="70" rx="11" ry="15" fill="#2D8C7C" transform="rotate(15 122 70)" />
      {/* Confused eyes (X shapes) */}
      <line x1="90" y1="74" x2="96" y2="80" stroke="#1C1A18" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="96" y1="74" x2="90" y2="80" stroke="#1C1A18" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="104" y1="74" x2="110" y2="80" stroke="#1C1A18" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="110" y1="74" x2="104" y2="80" stroke="#1C1A18" strokeWidth="2.5" strokeLinecap="round" />
      {/* Nose */}
      <ellipse cx="100" cy="86" rx="4.5" ry="3" fill="#1C1A18" />
      {/* Tilted question mark */}
      <text x="128" y="50" fontSize="28" fill="#E8924A" fontFamily="DM Sans" fontWeight="700" transform="rotate(15 130 44)">?</text>
      {/* Paws */}
      <ellipse cx="80" cy="138" rx="11" ry="8" fill="#2D8C7C" />
      <ellipse cx="120" cy="138" rx="11" ry="8" fill="#2D8C7C" />
      {/* 404 text area */}
      <text x="18" y="40" fontSize="26" fill="#C4BDB8" fontFamily="DM Sans" fontWeight="700">404</text>
    </svg>
  );
}
