interface ErrorIllustrationProps {
  className?: string;
}

export function ErrorIllustration({ className }: ErrorIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* T-shirt silhouette */}
      <path
        d="M60 50L78 35H122L140 50L128 62V125H72V62L60 50Z"
        fill="#fef3c7"
        stroke="#fbbf24"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Neckline */}
      <path
        d="M83 35C83 41 89 46 100 46C111 46 117 41 117 35"
        stroke="#fbbf24"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Warning triangle on the shirt */}
      <path
        d="M100 65L118 100H82L100 65Z"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Exclamation mark in triangle */}
      <line
        x1="100"
        y1="74"
        x2="100"
        y2="88"
        stroke="#f59e0b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="100" cy="95" r="1.5" fill="#f59e0b" />
      {/* Sparkle/lightning bolt top-right */}
      <path
        d="M152 30L148 42L154 40L150 52"
        stroke="#f59e0b"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.6"
      />
      {/* Small dots floating */}
      <circle cx="45" cy="60" r="2" fill="#fbbf24" opacity="0.4" />
      <circle cx="160" cy="70" r="1.5" fill="#fbbf24" opacity="0.3" />
      <circle cx="55" cy="120" r="1.5" fill="#fbbf24" opacity="0.3" />
    </svg>
  );
}
