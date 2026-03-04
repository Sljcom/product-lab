interface EmptyFeedProps {
  className?: string;
}

export default function EmptyFeed({ className }: EmptyFeedProps) {
  return (
    <svg
      width="200"
      height="160"
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Newspaper/inbox outline */}
      <rect x="40" y="30" width="120" height="90" rx="8" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="4 2" opacity="0.3" />
      <rect x="55" y="45" width="90" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />
      <rect x="55" y="60" width="70" height="6" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.3" />
      <rect x="55" y="72" width="80" height="6" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.3" />
      <rect x="55" y="84" width="60" height="6" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.3" />
      {/* Plus symbol */}
      <circle cx="150" cy="110" r="18" fill="currentColor" opacity="0.1" />
      <line x1="150" y1="103" x2="150" y2="117" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <line x1="143" y1="110" x2="157" y2="110" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
