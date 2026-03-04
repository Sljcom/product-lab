import { cn } from "@/lib/utils";

interface VersionBadgeProps {
  version: string;
  className?: string;
}

export function VersionBadge({ version, className }: VersionBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-brand-50 px-2.5 py-1 font-mono text-sm font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-400",
        className
      )}
    >
      {version}
    </span>
  );
}
