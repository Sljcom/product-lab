import { cn } from "@/lib/utils";

interface ServerErrorIllustrationProps {
  className?: string;
}

export function ServerErrorIllustration({ className }: ServerErrorIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-slate-300 dark:text-slate-600", className)}
      aria-hidden="true"
    >
      {/* Circuit board */}
      <rect x="50" y="60" width="140" height="80" rx="8" stroke="currentColor" strokeWidth="2" />
      {/* Circuit traces */}
      <path d="M70 80H100V100H130" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M80 120H110L120 110H150" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M70 100H85" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M155 80H170" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      {/* Nodes */}
      <circle cx="70" cy="80" r="3" fill="currentColor" opacity="0.3" />
      <circle cx="130" cy="100" r="3" fill="currentColor" opacity="0.3" />
      <circle cx="80" cy="120" r="3" fill="currentColor" opacity="0.3" />
      <circle cx="170" cy="80" r="3" fill="currentColor" opacity="0.3" />
      {/* Crack / break */}
      <path d="M115 58L110 72L120 80L108 90L118 100L106 110L116 120L110 142" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      {/* Sparks */}
      <path d="M122 70L128 64" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M104 92L96 88" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M122 102L130 106" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <circle cx="130" cy="62" r="1.5" fill="currentColor" opacity="0.3" />
      <circle cx="94" cy="86" r="1.5" fill="currentColor" opacity="0.3" />
      <circle cx="132" cy="108" r="1.5" fill="currentColor" opacity="0.3" />
      <circle cx="100" cy="165" r="2" fill="currentColor" opacity="0.3" />
      <circle cx="112" cy="165" r="2" fill="currentColor" opacity="0.3" />
      <circle cx="124" cy="165" r="2" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
