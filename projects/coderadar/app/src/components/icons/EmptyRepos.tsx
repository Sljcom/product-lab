import { cn } from "@/lib/utils/cn";

interface EmptyReposProps {
  className?: string;
}

function EmptyRepos({ className }: EmptyReposProps) {
  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <svg
        viewBox="0 0 200 180"
        fill="none"
        className="h-40 w-48"
        aria-hidden="true"
      >
        {/* Radar dish base */}
        <ellipse cx="100" cy="160" rx="60" ry="8" fill="#1F2937" />
        {/* Stand */}
        <rect x="96" y="120" width="8" height="40" rx="2" fill="#374151" />
        {/* Dish */}
        <path
          d="M40 100 Q100 40 160 100"
          stroke="#374151"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M55 100 Q100 55 145 100"
          stroke="#4B5563"
          strokeWidth="3"
          fill="#1F2937"
          strokeLinecap="round"
        />
        {/* Feed horn */}
        <circle cx="100" cy="85" r="6" fill="#374151" stroke="#4B5563" strokeWidth="2" />
        <line
          x1="100"
          y1="91"
          x2="100"
          y2="120"
          stroke="#4B5563"
          strokeWidth="3"
        />
        {/* Signal waves (faded/empty) */}
        <path
          d="M80 50 Q100 35 120 50"
          stroke="#374151"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.4"
        />
        <path
          d="M70 40 Q100 20 130 40"
          stroke="#374151"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.3"
        />
        <path
          d="M60 30 Q100 5 140 30"
          stroke="#374151"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.2"
        />
      </svg>
      <div className="text-center">
        <p className="text-base font-medium text-text-primary">
          No repositories connected yet
        </p>
        <p className="mt-1 text-sm text-text-muted">
          Connect your GitHub account to start scanning
        </p>
      </div>
    </div>
  );
}

export default EmptyRepos;
