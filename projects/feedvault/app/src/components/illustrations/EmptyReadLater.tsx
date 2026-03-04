interface EmptyReadLaterProps {
  className?: string;
}

export default function EmptyReadLater({ className }: EmptyReadLaterProps) {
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
      {/* Clock outline */}
      <circle cx="80" cy="80" r="40" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.4" />
      <line x1="80" y1="80" x2="80" y2="55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <line x1="80" y1="80" x2="97" y2="90" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <circle cx="80" cy="80" r="3" fill="currentColor" opacity="0.5" />
      {/* Dotted list beside clock */}
      <line x1="135" y1="52" x2="165" y2="52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4" strokeDasharray="4 3" />
      <line x1="135" y1="64" x2="160" y2="64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" strokeDasharray="4 3" />
      <line x1="135" y1="76" x2="155" y2="76" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.2" strokeDasharray="4 3" />
      <line x1="135" y1="88" x2="163" y2="88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" strokeDasharray="4 3" />
      <line x1="135" y1="100" x2="158" y2="100" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.2" strokeDasharray="4 3" />
    </svg>
  );
}
