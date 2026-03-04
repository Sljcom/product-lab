import { cn } from "@/lib/utils";

interface EmptyStateProps {
  variant?: "no-scans" | "all-clear" | "not-found" | "error";
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

function NoScansIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="size-40 text-gray-300" fill="none">
      {/* Shield body */}
      <path
        d="M100 30L45 55v35c0 33 22 63 55 70 33-7 55-37 55-70V55L100 30z"
        stroke="currentColor"
        strokeWidth="3"
        fill="#EEF2FF"
      />
      {/* Magnifying glass */}
      <circle
        cx="105"
        cy="95"
        r="22"
        stroke="#4F46E5"
        strokeWidth="3"
        fill="white"
      />
      <line
        x1="121"
        y1="111"
        x2="135"
        y2="125"
        stroke="#4F46E5"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Code lines inside magnifier */}
      <line x1="92" y1="88" x2="108" y2="88" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <line x1="92" y1="95" x2="115" y2="95" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <line x1="92" y1="102" x2="104" y2="102" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function AllClearIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="size-40 text-safe" fill="none">
      {/* Shield body */}
      <path
        d="M100 30L45 55v35c0 33 22 63 55 70 33-7 55-37 55-70V55L100 30z"
        fill="#ECFDF5"
        stroke="currentColor"
        strokeWidth="3"
      />
      {/* Checkmark */}
      <path
        d="M78 100l15 15 30-30"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sparkles */}
      <circle cx="55" cy="45" r="3" fill="#059669" opacity="0.6" />
      <circle cx="145" cy="50" r="2.5" fill="#059669" opacity="0.4" />
      <circle cx="150" cy="115" r="2" fill="#059669" opacity="0.5" />
      <circle cx="50" cy="120" r="2.5" fill="#059669" opacity="0.3" />
    </svg>
  );
}

function NotFoundIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="size-40 text-gray-300" fill="none">
      {/* Shield body */}
      <path
        d="M100 30L45 55v35c0 33 22 63 55 70 33-7 55-37 55-70V55L100 30z"
        stroke="currentColor"
        strokeWidth="3"
        fill="#F8FAFC"
      />
      {/* Question mark */}
      <path
        d="M90 80c0-8 7-13 13-13s13 5 13 13c0 6-5 9-10 12v5"
        stroke="#94A3B8"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="103" cy="115" r="3" fill="#94A3B8" />
    </svg>
  );
}

function ErrorIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="size-40 text-gray-300" fill="none">
      {/* Shield body */}
      <path
        d="M100 30L45 55v35c0 33 22 63 55 70 33-7 55-37 55-70V55L100 30z"
        stroke="currentColor"
        strokeWidth="3"
        fill="#FEF2F2"
      />
      {/* Wrench */}
      <path
        d="M115 82c3-3 3-8 0-11s-8-3-11 0l-22 22c-3 3-3 8 0 11s8 3 11 0l22-22z"
        stroke="#DC2626"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="86" cy="108" r="4" stroke="#DC2626" strokeWidth="2" fill="none" />
    </svg>
  );
}

const ILLUSTRATIONS = {
  "no-scans": NoScansIllustration,
  "all-clear": AllClearIllustration,
  "not-found": NotFoundIllustration,
  error: ErrorIllustration,
} as const;

export function EmptyState({
  variant = "no-scans",
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const Illustration = ILLUSTRATIONS[variant];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 text-center",
        className
      )}
    >
      <Illustration />
      <h3 className="mt-4 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-gray-500">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
