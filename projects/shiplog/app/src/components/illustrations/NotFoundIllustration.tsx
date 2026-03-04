import { cn } from "@/lib/utils";

interface NotFoundIllustrationProps {
  className?: string;
}

export function NotFoundIllustration({ className }: NotFoundIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-slate-300 dark:text-slate-600", className)}
      aria-hidden="true"
    >
      {/* Astronaut helmet */}
      <circle cx="120" cy="70" r="36" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="120" cy="70" rx="24" ry="22" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <path d="M108 60C112 56 128 56 132 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      {/* Body */}
      <path d="M96 106C96 94 108 88 120 88C132 88 144 94 144 106" stroke="currentColor" strokeWidth="2" />
      <rect x="100" y="106" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="2" />
      <rect x="140" y="100" width="12" height="24" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      {/* Floating limbs */}
      <path d="M100 118L78 108" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M140 112L160 100" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M108 138L98 160" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M132 138L142 158" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Stars */}
      <path d="M40 40L42 44L46 44L43 47L44 51L40 48L36 51L37 47L34 44L38 44Z" fill="currentColor" opacity="0.3" />
      <path d="M190 80L192 84L196 84L193 87L194 91L190 88L186 91L187 87L184 84L188 84Z" fill="currentColor" opacity="0.2" />
      <circle cx="60" cy="140" r="2" fill="currentColor" opacity="0.2" />
      <circle cx="180" cy="50" r="1.5" fill="currentColor" opacity="0.25" />
      <path d="M152 106C162 106 172 96 178 80" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeDasharray="4 4" opacity="0.3" />
    </svg>
  );
}
