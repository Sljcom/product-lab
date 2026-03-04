interface EmptyWishlistIllustrationProps {
  className?: string;
}

export function EmptyWishlistIllustration({ className }: EmptyWishlistIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Large heart outline — empty, dashed to show "nothing saved yet" */}
      <path
        d="M100 130C100 130 45 95 45 65C45 50 55 38 70 38C80 38 90 45 100 55C110 45 120 38 130 38C145 38 155 50 155 65C155 95 100 130 100 130Z"
        stroke="#c4b5fd"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 4"
        fill="none"
        opacity="0.6"
      />
      {/* Inner subtle heart fill for depth */}
      <path
        d="M100 120C100 120 55 90 55 67C55 55 62 46 73 46C81 46 90 52 100 60C110 52 119 46 127 46C138 46 145 55 145 67C145 90 100 120 100 120Z"
        fill="#ede9fe"
        opacity="0.4"
      />
      {/* Small sparkle top-left */}
      <path
        d="M38 42L39.5 46.5L44 48L39.5 49.5L38 54L36.5 49.5L32 48L36.5 46.5L38 42Z"
        fill="#a78bfa"
        opacity="0.3"
      />
      {/* Small sparkle top-right */}
      <path
        d="M162 50L163 53L166 54L163 55L162 58L161 55L158 54L161 53L162 50Z"
        fill="#c4b5fd"
        opacity="0.25"
      />
      {/* Tiny dot accents */}
      <circle cx="100" cy="82" r="2" fill="#c4b5fd" opacity="0.3" />
      <circle cx="90" cy="75" r="1.5" fill="#a78bfa" opacity="0.2" />
      <circle cx="110" cy="75" r="1.5" fill="#a78bfa" opacity="0.2" />
      {/* Bottom sparkle */}
      <path
        d="M60 120L61 123L64 124L61 125L60 128L59 125L56 124L59 123L60 120Z"
        fill="#c4b5fd"
        opacity="0.2"
      />
    </svg>
  );
}
