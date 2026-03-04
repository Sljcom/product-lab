import { cn } from "@/lib/utils/cn";

interface AllClearProps {
  className?: string;
}

function AllClear({ className }: AllClearProps) {
  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="h-40 w-40"
        aria-hidden="true"
      >
        {/* Shield background */}
        <path
          d="M100 20 L160 50 L160 110 Q160 160 100 185 Q40 160 40 110 L40 50 Z"
          fill="#10B981"
          opacity="0.1"
        />
        <path
          d="M100 20 L160 50 L160 110 Q160 160 100 185 Q40 160 40 110 L40 50 Z"
          stroke="#10B981"
          strokeWidth="2.5"
          fill="none"
          opacity="0.6"
        />
        {/* Checkmark */}
        <path
          d="M72 100 L92 120 L132 75"
          stroke="#10B981"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Sparkles */}
        <circle cx="30" cy="40" r="2" fill="#F59E0B" opacity="0.6" />
        <circle cx="170" cy="35" r="2.5" fill="#3B82F6" opacity="0.6" />
        <circle cx="25" cy="130" r="1.5" fill="#06B6D4" opacity="0.5" />
        <circle cx="175" cy="140" r="2" fill="#F59E0B" opacity="0.5" />
        <path
          d="M165 70 L170 65 L175 70 L170 75 Z"
          fill="#10B981"
          opacity="0.4"
        />
        <path
          d="M25 80 L30 75 L35 80 L30 85 Z"
          fill="#3B82F6"
          opacity="0.4"
        />
      </svg>
      <div className="text-center">
        <p className="text-base font-medium text-grade-a">
          Your codebase is in great shape!
        </p>
        <p className="mt-1 text-sm text-text-muted">
          All checks passed with flying colors
        </p>
      </div>
    </div>
  );
}

export default AllClear;
