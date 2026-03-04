import clsx from 'clsx';

interface NotFoundIllustrationProps {
  className?: string;
}

export function NotFoundIllustration({ className }: NotFoundIllustrationProps) {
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

      {/* Oven body */}
      <rect x="45" y="55" width="110" height="100" rx="8" fill="white" stroke="#78716C" strokeWidth="2" />

      {/* Oven top panel */}
      <rect x="45" y="55" width="110" height="25" rx="8" fill="#F5F4EF" stroke="#78716C" strokeWidth="2" />
      <rect x="45" y="68" width="110" height="12" fill="#F5F4EF" stroke="#78716C" strokeWidth="2" />

      {/* Timer dial — expired */}
      <circle cx="75" cy="67" r="7" fill="white" stroke="#C2410C" strokeWidth="1.5" />
      {/* Timer hand pointing to 0 */}
      <line x1="75" y1="67" x2="75" y2="62" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
      {/* Timer tick marks */}
      <line x1="75" y1="61" x2="75" y2="62.5" stroke="#78716C" strokeWidth="0.75" />
      <line x1="80.5" y1="67" x2="79" y2="67" stroke="#78716C" strokeWidth="0.75" />
      <line x1="75" y1="73" x2="75" y2="71.5" stroke="#78716C" strokeWidth="0.75" />
      <line x1="69.5" y1="67" x2="71" y2="67" stroke="#78716C" strokeWidth="0.75" />

      {/* Temperature knob */}
      <circle cx="100" cy="67" r="5" fill="white" stroke="#78716C" strokeWidth="1.5" />
      <line x1="100" y1="67" x2="100" y2="63.5" stroke="#78716C" strokeWidth="1.5" strokeLinecap="round" />

      {/* Second knob */}
      <circle cx="120" cy="67" r="5" fill="white" stroke="#78716C" strokeWidth="1.5" />
      <line x1="120" y1="67" x2="122" y2="64" stroke="#78716C" strokeWidth="1.5" strokeLinecap="round" />

      {/* Oven door — slightly ajar */}
      <g>
        {/* Door frame */}
        <rect x="55" y="85" width="90" height="60" rx="3" fill="#F5F4EF" stroke="#78716C" strokeWidth="1.5" />

        {/* Glass window */}
        <rect x="62" y="90" width="76" height="40" rx="2" fill="#FFF7ED" stroke="#A8A29E" strokeWidth="1" />

        {/* Window reflection */}
        <line x1="68" y1="95" x2="72" y2="105" stroke="white" strokeWidth="2" opacity="0.6" strokeLinecap="round" />

        {/* Door handle */}
        <rect x="90" y="133" width="20" height="4" rx="2" fill="#78716C" />
      </g>

      {/* Oven door slightly open effect — bottom of door peeking out */}
      <path
        d="M55 145L52 152C52 153.1 52.9 154 54 154H146C147.1 154 148 153.1 148 152L145 145"
        fill="#F5F4EF"
        stroke="#78716C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Steam / smoke wisps rising from the opening */}
      <path
        d="M80 148C78 140 82 138 80 132"
        stroke="#A8A29E"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M100 150C98 141 102 138 100 130"
        stroke="#A8A29E"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.3"
      />
      <path
        d="M120 148C118 140 122 138 120 132"
        stroke="#A8A29E"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
      />

      {/* "Ding!" burst marks by the timer */}
      <line x1="60" y1="52" x2="58" y2="48" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="65" y1="50" x2="64" y2="45" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="70" y1="49" x2="70" y2="44" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="75" y1="49" x2="76" y2="44" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="80" y1="50" x2="82" y2="46" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />

      {/* Oven feet */}
      <rect x="55" y="155" width="10" height="6" rx="2" fill="#78716C" />
      <rect x="135" y="155" width="10" height="6" rx="2" fill="#78716C" />

      {/* Decorative dots */}
      <circle cx="38" cy="90" r="2" fill="#C2410C" opacity="0.12" />
      <circle cx="168" cy="75" r="2.5" fill="#C2410C" opacity="0.1" />
      <circle cx="160" cy="165" r="2" fill="#C2410C" opacity="0.08" />
    </svg>
  );
}
