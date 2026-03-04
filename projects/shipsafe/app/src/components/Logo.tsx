import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  compact?: boolean;
}

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        viewBox="0 0 32 32"
        className="size-8 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 2L4 8v8c0 7.732 5.12 14.452 12 16 6.88-1.548 12-8.268 12-16V8L16 2z"
          fill="#4F46E5"
        />
        <path
          d="M16 4L6 9.2v6.8c0 6.628 4.267 12.412 10 13.8V4z"
          fill="#818CF8"
          opacity="0.4"
        />
        <path
          d="M13 16l2.5 2.5L20.5 13"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {!compact && (
        <span className="text-xl font-bold tracking-tight text-navy">
          Ship<span className="text-indigo">Safe</span>
        </span>
      )}
    </div>
  );
}
