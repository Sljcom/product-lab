import { cn } from "@/lib/utils";

interface EmptyProjectsProps {
  className?: string;
}

export function EmptyProjects({ className }: EmptyProjectsProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-slate-300 dark:text-slate-600", className)}
      aria-hidden="true"
    >
      {/* Disconnected plug — left side */}
      <rect x="40" y="56" width="40" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
      <line x1="56" y1="56" x2="56" y2="44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="64" y1="56" x2="64" y2="44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="40" y1="68" x2="24" y2="68" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Socket — right side */}
      <rect x="100" y="52" width="48" height="32" rx="6" stroke="currentColor" strokeWidth="2" />
      <rect x="112" y="60" width="6" height="16" rx="2" fill="currentColor" opacity="0.3" />
      <rect x="126" y="60" width="6" height="16" rx="2" fill="currentColor" opacity="0.3" />
      <line x1="148" y1="68" x2="168" y2="68" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Lightning bolt in gap */}
      <path d="M88 60L92 66H86L90 72" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      {/* Ground line */}
      <line x1="30" y1="100" x2="170" y2="100" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      <circle cx="80" cy="120" r="2" fill="currentColor" opacity="0.3" />
      <circle cx="92" cy="120" r="2" fill="currentColor" opacity="0.3" />
      <circle cx="104" cy="120" r="2" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
