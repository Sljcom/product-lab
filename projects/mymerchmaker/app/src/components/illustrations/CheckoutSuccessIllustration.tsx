interface CheckoutSuccessIllustrationProps {
  className?: string;
}

export function CheckoutSuccessIllustration({ className }: CheckoutSuccessIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* T-shirt with checkmark — the order! */}
      <path
        d="M65 55L80 42H120L135 55L125 65V118H75V65L65 55Z"
        fill="url(#success-gradient)"
        strokeLinejoin="round"
      />
      {/* Neckline */}
      <path
        d="M85 42C85 48 90 52 100 52C110 52 115 48 115 42"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      {/* Checkmark on shirt */}
      <path
        d="M88 82L96 92L114 72"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Confetti sparkles */}
      <path
        d="M42 45L44 50L49 52L44 54L42 59L40 54L35 52L40 50L42 45Z"
        fill="#fbbf24"
        opacity="0.7"
      />
      <path
        d="M158 38L159.5 42L163.5 43.5L159.5 45L158 49L156.5 45L152.5 43.5L156.5 42L158 38Z"
        fill="#a78bfa"
        opacity="0.6"
      />
      <path
        d="M165 85L166 88L169 89L166 90L165 93L164 90L161 89L164 88L165 85Z"
        fill="#34d399"
        opacity="0.5"
      />
      {/* Confetti dots */}
      <circle cx="50" cy="75" r="2.5" fill="#f472b6" opacity="0.5" />
      <circle cx="155" cy="60" r="2" fill="#60a5fa" opacity="0.5" />
      <circle cx="38" cy="100" r="1.5" fill="#fbbf24" opacity="0.4" />
      <circle cx="168" cy="110" r="2" fill="#c084fc" opacity="0.4" />
      <circle cx="148" cy="28" r="1.5" fill="#34d399" opacity="0.4" />
      {/* Small confetti rectangles */}
      <rect
        x="52"
        y="30"
        width="6"
        height="3"
        rx="1"
        fill="#f472b6"
        opacity="0.4"
        transform="rotate(25 55 31)"
      />
      <rect
        x="142"
        y="95"
        width="5"
        height="2.5"
        rx="1"
        fill="#60a5fa"
        opacity="0.35"
        transform="rotate(-15 144 96)"
      />
      {/* Shadow */}
      <ellipse
        cx="100"
        cy="130"
        rx="40"
        ry="4"
        fill="#10b981"
        opacity="0.12"
      />
      <defs>
        <linearGradient
          id="success-gradient"
          x1="65"
          y1="42"
          x2="135"
          y2="118"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#10b981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
    </svg>
  );
}
