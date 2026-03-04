export default function EmptySearch({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="150" cy="110" r="90" fill="#EBF0FF" opacity="0.5" />
      {/* Building with question mark */}
      <rect x="100" y="60" width="100" height="120" rx="4" fill="#E2E6EC" />
      <rect x="115" y="45" width="70" height="135" rx="4" fill="#F0F2F5" stroke="#E2E6EC" strokeWidth="2" />
      <rect x="130" y="30" width="40" height="150" rx="4" fill="white" stroke="#E2E6EC" strokeWidth="1.5" />
      {/* Question mark */}
      <text x="150" y="120" textAnchor="middle" fontFamily="DM Sans, system-ui" fontWeight="700" fontSize="48" fill="#8896AA">?</text>
      {/* Door */}
      <rect x="140" y="154" width="20" height="28" rx="2" fill="#E2E6EC" />
      {/* Ground line */}
      <line x1="80" y1="180" x2="220" y2="180" stroke="#E2E6EC" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
