interface SettingsIllustrationProps {
  className?: string;
}

export function SettingsIllustration({ className }: SettingsIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background circle */}
      <circle cx="100" cy="75" r="55" fill="#ede9fe" opacity="0.5" />

      {/* Main gear */}
      <g transform="translate(100, 75)">
        {/* Gear teeth */}
        <path
          d="M-5 -32L5 -32L7 -26L12 -24L18 -28L25 -21L21 -15L23 -10L29 -8L29 2L23 4L21 9L25 15L18 22L12 18L7 20L5 26L-5 26L-7 20L-12 18L-18 22L-25 15L-21 9L-23 4L-29 2L-29 -8L-23 -10L-21 -15L-25 -21L-18 -28L-12 -24L-7 -26Z"
          fill="white"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Inner circle */}
        <circle r="12" fill="white" stroke="#7c3aed" strokeWidth="2" />
        {/* Center dot */}
        <circle r="4" fill="#7c3aed" opacity="0.3" />
      </g>

      {/* Small gear (top-right) */}
      <g transform="translate(145, 45)">
        <path
          d="M-3 -16L3 -16L4 -13L7 -12L10 -14L13 -11L11 -8L12 -5L15 -4L15 2L12 3L11 6L13 9L10 12L7 10L4 11L3 14L-3 14L-4 11L-7 10L-10 12L-13 9L-11 6L-12 3L-15 2L-15 -4L-12 -5L-11 -8L-13 -11L-10 -14L-7 -12L-4 -13Z"
          fill="#dbeafe"
          stroke="#93c5fd"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle r="6" fill="white" stroke="#93c5fd" strokeWidth="1.5" />
      </g>

      {/* Toggle switch (bottom-left) */}
      <g transform="translate(42, 95)">
        <rect
          x="0"
          y="0"
          width="30"
          height="16"
          rx="8"
          fill="#7c3aed"
          opacity="0.8"
        />
        <circle cx="22" cy="8" r="5.5" fill="white" />
      </g>

      {/* Slider bar (bottom-right) */}
      <g transform="translate(128, 105)">
        <rect
          x="0"
          y="4"
          width="40"
          height="4"
          rx="2"
          fill="#93c5fd"
          opacity="0.4"
        />
        <rect
          x="0"
          y="4"
          width="25"
          height="4"
          rx="2"
          fill="#7c3aed"
          opacity="0.6"
        />
        <circle cx="25" cy="6" r="5" fill="white" stroke="#7c3aed" strokeWidth="1.5" />
      </g>

      {/* Shield icon (privacy) */}
      <g transform="translate(55, 35)">
        <path
          d="M8 0L16 4V10C16 15 12 18 8 20C4 18 0 15 0 10V4L8 0Z"
          fill="none"
          stroke="#c026d3"
          strokeWidth="1.5"
          strokeLinejoin="round"
          opacity="0.5"
        />
        <path
          d="M5 10L7.5 12.5L11.5 7.5"
          stroke="#c026d3"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.5"
        />
      </g>

      {/* Decorative dots */}
      <circle cx="35" cy="65" r="2" fill="#7c3aed" opacity="0.2" />
      <circle cx="170" cy="85" r="1.5" fill="#93c5fd" opacity="0.3" />
      <circle cx="85" cy="125" r="1.5" fill="#c026d3" opacity="0.2" />

      {/* Shadow */}
      <ellipse cx="100" cy="140" rx="50" ry="4" fill="#7c3aed" opacity="0.1" />
    </svg>
  );
}
