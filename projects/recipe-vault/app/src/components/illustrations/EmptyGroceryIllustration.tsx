import clsx from 'clsx';

interface EmptyGroceryIllustrationProps {
  className?: string;
}

export function EmptyGroceryIllustration({ className }: EmptyGroceryIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx('w-[200px] h-[200px]', className)}
      aria-hidden="true"
    >
      {/* Background circle */}
      <circle cx="100" cy="100" r="90" fill="#FFF7ED" />

      {/* Shopping bag body */}
      <path
        d="M55 75L50 165C50 168.314 52.686 171 56 171H144C147.314 171 150 168.314 150 165L145 75H55Z"
        fill="white"
        stroke="#78716C"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Bag handles */}
      <path
        d="M75 75V60C75 46.193 86.193 35 100 35C113.807 35 125 46.193 125 60V75"
        stroke="#78716C"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Bag fold / opening */}
      <path
        d="M55 75H145"
        stroke="#78716C"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Bag paper texture lines */}
      <line x1="65" y1="95" x2="62" y2="155" stroke="#E8E6DF" strokeWidth="0.75" />
      <line x1="85" y1="95" x2="83" y2="155" stroke="#E8E6DF" strokeWidth="0.75" />
      <line x1="105" y1="95" x2="104" y2="155" stroke="#E8E6DF" strokeWidth="0.75" />
      <line x1="125" y1="95" x2="126" y2="155" stroke="#E8E6DF" strokeWidth="0.75" />

      {/* Small leaf / herb sprig coming out of the bag */}
      <g transform="translate(108, 50)">
        {/* Stem */}
        <path
          d="M0 25C2 18 5 10 3 0"
          stroke="#78716C"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Left leaf */}
        <path
          d="M3 8C-2 4 -5 0 -3 -2C0 0 4 3 3 8Z"
          fill="#C2410C"
          opacity="0.6"
        />

        {/* Right leaf */}
        <path
          d="M3 14C8 10 11 6 9 4C6 6 4 10 3 14Z"
          fill="#C2410C"
          opacity="0.5"
        />

        {/* Top leaf */}
        <path
          d="M3 2C1 -3 -1 -6 0 -7C2 -5 4 -2 3 2Z"
          fill="#C2410C"
          opacity="0.7"
        />
      </g>

      {/* Second small sprig */}
      <g transform="translate(85, 55)">
        {/* Stem */}
        <path
          d="M0 20C-1 14 -2 8 0 2"
          stroke="#A8A29E"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />

        {/* Leaves */}
        <path
          d="M0 10C-4 7 -6 4 -4 3C-2 4 0 7 0 10Z"
          fill="#C2410C"
          opacity="0.35"
        />
        <path
          d="M0 5C4 2 6 -1 4 -2C2 -1 0 2 0 5Z"
          fill="#C2410C"
          opacity="0.4"
        />
      </g>

      {/* Empty checklist lines inside the bag */}
      <g opacity="0.5">
        {/* Checkbox + line */}
        <rect x="72" y="100" width="6" height="6" rx="1" stroke="#A8A29E" strokeWidth="1" fill="none" />
        <line x1="82" y1="103" x2="120" y2="103" stroke="#E8E6DF" strokeWidth="1.5" strokeDasharray="4 3" strokeLinecap="round" />

        <rect x="72" y="116" width="6" height="6" rx="1" stroke="#A8A29E" strokeWidth="1" fill="none" />
        <line x1="82" y1="119" x2="115" y2="119" stroke="#E8E6DF" strokeWidth="1.5" strokeDasharray="4 3" strokeLinecap="round" />

        <rect x="72" y="132" width="6" height="6" rx="1" stroke="#A8A29E" strokeWidth="1" fill="none" />
        <line x1="82" y1="135" x2="118" y2="135" stroke="#E8E6DF" strokeWidth="1.5" strokeDasharray="4 3" strokeLinecap="round" />
      </g>

      {/* Subtle decorative dots */}
      <circle cx="40" cy="55" r="2" fill="#C2410C" opacity="0.12" />
      <circle cx="165" cy="80" r="2.5" fill="#C2410C" opacity="0.1" />
      <circle cx="155" cy="170" r="2" fill="#C2410C" opacity="0.08" />
    </svg>
  );
}
