export function NotFound() {
  return (
    <svg
      viewBox="0 0 240 200"
      width="240"
      height="200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Page not found — missing key"
    >
      {/* Keyboard base */}
      <rect x="20" y="100" width="200" height="80" rx="10" fill="#151820" stroke="#2A2E42" strokeWidth="2" />

      {/* Keys row 1 */}
      {[40, 68, 96, 124, 152, 180].map((x) => (
        <rect key={x} x={x} y="112" width="20" height="18" rx="4" fill="#1D2030" stroke="#2A2E42" strokeWidth="1" />
      ))}

      {/* Keys row 2 */}
      {[50, 78, 106, 134, 162].map((x) => (
        <rect key={x} x={x} y="138" width="20" height="18" rx="4" fill="#1D2030" stroke="#2A2E42" strokeWidth="1" />
      ))}

      {/* Missing key hole (where a key used to be) */}
      <rect x="124" y="112" width="20" height="18" rx="4" fill="#0D0F14" stroke="#2A2E42" strokeWidth="1" strokeDasharray="3 2" />

      {/* Floating missing key */}
      <rect x="122" y="55" width="24" height="20" rx="4" fill="#F5C842" opacity="0.9" />
      <text x="134" y="69" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="700" fill="#0D0F14" textAnchor="middle">?</text>

      {/* Floating animation dots */}
      <circle cx="130" cy="82" r="2" fill="#F5C842" opacity="0.7" />
      <circle cx="130" cy="90" r="2" fill="#F5C842" opacity="0.4" />
      <circle cx="130" cy="98" r="2" fill="#F5C842" opacity="0.2" />

      {/* 404 text */}
      <text x="120" y="40" fontFamily="Space Grotesk, sans-serif" fontSize="32" fontWeight="700" fill="#E8EAF0" textAnchor="middle" opacity="0.15">404</text>
    </svg>
  );
}
