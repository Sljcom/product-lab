interface EmptySearchProps {
  className?: string;
}

export default function EmptySearch({ className }: EmptySearchProps) {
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
      {/* Page outline */}
      <rect x="55" y="25" width="90" height="110" rx="6" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.25" />
      <line x1="70" y1="50" x2="130" y2="50" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
      <line x1="70" y1="64" x2="120" y2="64" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
      <line x1="70" y1="78" x2="115" y2="78" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
      {/* Magnifying glass */}
      <circle cx="115" cy="105" r="22" stroke="currentColor" strokeWidth="2.5" fill="white" opacity="0.9" />
      <circle cx="115" cy="105" r="14" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
      <line x1="125" y1="116" x2="137" y2="128" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}
