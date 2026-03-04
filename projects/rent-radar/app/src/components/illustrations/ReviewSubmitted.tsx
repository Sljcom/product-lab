export default function ReviewSubmitted({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="150" cy="110" r="90" fill="#F0FDF4" opacity="0.8" />
      {/* Envelope */}
      <rect x="75" y="85" width="150" height="100" rx="6" fill="white" stroke="#16A34A" strokeWidth="2" />
      <path d="M75 91 L150 138 L225 91" stroke="#16A34A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Flying motion lines */}
      <line x1="54" y1="95" x2="68" y2="95" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <line x1="48" y1="108" x2="64" y2="108" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <line x1="54" y1="121" x2="68" y2="121" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
      {/* Checkmark circle */}
      <circle cx="220" cy="75" r="22" fill="#16A34A" />
      <path d="M210 75 L217 82 L231 67" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
