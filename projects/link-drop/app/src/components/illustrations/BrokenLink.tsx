interface BrokenLinkProps {
  className?: string;
}

export function BrokenLink({ className }: BrokenLinkProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Broken chain links */}
      {/* Left link */}
      <path
        d="M60 70a12 12 0 010-16.97l8.49-8.49a12 12 0 0116.97 0l4.24 4.24"
        stroke="#F97066"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M72 82a12 12 0 01-16.97 0l-4.24-4.24"
        stroke="#F97066"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Right link (separated/broken) */}
      <path
        d="M120 85a12 12 0 010 16.97l-8.49 8.49a12 12 0 01-16.97 0l-4.24-4.24"
        stroke="#F97066"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M108 73a12 12 0 0116.97 0l4.24 4.24"
        stroke="#F97066"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Break marks */}
      <line x1="86" y1="68" x2="94" y2="60" stroke="#FCA5A1" strokeWidth="2" strokeLinecap="round" />
      <line x1="92" y1="72" x2="100" y2="64" stroke="#FCA5A1" strokeWidth="2" strokeLinecap="round" />

      {/* Sparks */}
      <circle cx="88" cy="58" r="2" fill="#F59E0B" opacity="0.8" />
      <circle cx="98" cy="68" r="1.5" fill="#F59E0B" opacity="0.6" />
      <circle cx="82" cy="64" r="1.5" fill="#F59E0B" opacity="0.7" />

      {/* 404 text below */}
      <text
        x="100"
        y="140"
        textAnchor="middle"
        className="font-heading"
        fill="#94A3B8"
        fontSize="14"
        fontWeight="600"
      >
        404
      </text>
    </svg>
  );
}
