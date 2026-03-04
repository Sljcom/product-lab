interface EmptyCartIllustrationProps {
  className?: string;
}

export function EmptyCartIllustration({ className }: EmptyCartIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Shopping bag */}
      <rect
        x="60"
        y="55"
        width="80"
        height="85"
        rx="6"
        fill="#ede9fe"
        stroke="#a78bfa"
        strokeWidth="2"
      />
      {/* Bag handles */}
      <path
        d="M82 55V40C82 30 90 22 100 22C110 22 118 30 118 40V55"
        stroke="#a78bfa"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Empty shirt ghost inside bag */}
      <path
        d="M85 80L91 74H109L115 80L112 84V105H88V84L85 80Z"
        fill="none"
        stroke="#c4b5fd"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeDasharray="4 3"
        opacity="0.6"
      />
      {/* Dotted neckline */}
      <path
        d="M93 74C93 76.5 96 78.5 100 78.5C104 78.5 107 76.5 107 74"
        stroke="#c4b5fd"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="3 2"
        opacity="0.6"
      />
      {/* "Empty" sparkle dots */}
      <circle cx="100" cy="92" r="1.5" fill="#c4b5fd" opacity="0.4" />
      <circle cx="95" cy="97" r="1" fill="#c4b5fd" opacity="0.3" />
      <circle cx="105" cy="97" r="1" fill="#c4b5fd" opacity="0.3" />
      {/* Floating sparkle */}
      <path
        d="M150 35L151.5 39.5L156 41L151.5 42.5L150 47L148.5 42.5L144 41L148.5 39.5L150 35Z"
        fill="#a78bfa"
        opacity="0.3"
      />
      <path
        d="M48 70L49 73L52 74L49 75L48 78L47 75L44 74L47 73L48 70Z"
        fill="#c4b5fd"
        opacity="0.25"
      />
    </svg>
  );
}
