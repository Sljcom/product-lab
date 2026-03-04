import { cn } from "@/lib/utils";

interface RaceFinishIllustrationProps {
  className?: string;
}

function RaceFinishIllustration({ className }: RaceFinishIllustrationProps) {
  return (
    <svg viewBox="0 0 200 160" className={cn("text-brand-accent", className)} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Trophy base */}
      <rect x="75" y="120" width="50" height="8" rx="2" fill="currentColor" opacity="0.3" />
      <rect x="85" y="105" width="30" height="18" rx="2" fill="currentColor" opacity="0.4" />

      {/* Trophy cup */}
      <path
        d="M65 40h70v30c0 22-15 38-35 38s-35-16-35-38V40z"
        fill="currentColor"
        opacity="0.6"
      />
      <path
        d="M70 45h60v25c0 19-13 33-30 33s-30-14-30-33V45z"
        fill="currentColor"
      />

      {/* Trophy handles */}
      <path
        d="M65 50c-10 0-18 8-18 18s8 18 18 18"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M135 50c10 0 18 8 18 18s-8 18-18 18"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* Star */}
      <path
        d="M100 55l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"
        fill="#F2F2F7"
      />

      {/* Motion lines */}
      <line x1="30" y1="30" x2="15" y2="25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <line x1="35" y1="20" x2="22" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
      <line x1="170" y1="30" x2="185" y2="25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <line x1="165" y1="20" x2="178" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />

      {/* Sparkles */}
      <circle cx="45" cy="45" r="2" fill="currentColor" opacity="0.5" />
      <circle cx="155" cy="45" r="2" fill="currentColor" opacity="0.5" />
      <circle cx="100" cy="20" r="3" fill="#F5A623" opacity="0.6" />
    </svg>
  );
}

export default RaceFinishIllustration;
