export default function EmptyDashboard({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="150" cy="110" r="90" fill="#EBF0FF" opacity="0.5" />
      {/* Paper / review sheet */}
      <rect x="90" y="50" width="120" height="150" rx="6" fill="white" stroke="#E2E6EC" strokeWidth="2" />
      {/* Lines on paper */}
      <line x1="108" y1="85" x2="192" y2="85" stroke="#E2E6EC" strokeWidth="2" strokeLinecap="round" />
      <line x1="108" y1="103" x2="180" y2="103" stroke="#E2E6EC" strokeWidth="2" strokeLinecap="round" />
      <line x1="108" y1="121" x2="185" y2="121" stroke="#E2E6EC" strokeWidth="2" strokeLinecap="round" />
      <line x1="108" y1="139" x2="172" y2="139" stroke="#E2E6EC" strokeWidth="2" strokeLinecap="round" />
      {/* Pencil */}
      <g transform="translate(170, 40) rotate(45)">
        <rect x="0" y="0" width="14" height="70" rx="2" fill="#1B4FDB" />
        <rect x="0" y="56" width="14" height="10" rx="0" fill="#F5A623" />
        <polygon points="0,66 14,66 7,80" fill="#1A2233" />
        <rect x="1" y="58" width="12" height="2" fill="rgba(0,0,0,0.15)" />
      </g>
      {/* Stars placeholder */}
      <g transform="translate(108, 60)">
        {[0,1,2,3,4].map(i => (
          <rect key={i} x={i * 14} y="0" width="10" height="10" rx="2" fill="#E2E6EC" />
        ))}
      </g>
    </svg>
  );
}
