import { cn } from "@/lib/utils";

interface EmptyReleasesProps {
  className?: string;
}

export function EmptyReleases({ className }: EmptyReleasesProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-slate-300 dark:text-slate-600", className)}
      aria-hidden="true"
    >
      {/* Empty inbox tray */}
      <path d="M50 90L65 50H135L150 90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 90H75L82 78H118L125 90H150V115H50V90Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 90H75L82 78H118L125 90H150" fill="currentColor" opacity="0.05" />
      {/* Arrow into tray */}
      <path d="M100 28V55" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M93 48L100 55L107 48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <circle cx="80" cy="135" r="2" fill="currentColor" opacity="0.3" />
      <circle cx="92" cy="135" r="2" fill="currentColor" opacity="0.3" />
      <circle cx="104" cy="135" r="2" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
