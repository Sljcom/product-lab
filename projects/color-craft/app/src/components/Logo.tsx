import clsx from "clsx";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

function Logo({ className = "h-8", iconOnly = false }: LogoProps) {
  if (iconOnly) {
    return (
      <svg
        viewBox="0 0 32 32"
        className={clsx("shrink-0", className)}
        aria-label="ColorCraft"
      >
        <rect width="32" height="32" rx="6" fill="#8B5CF6" />
        <circle cx="10" cy="11" r="4" fill="#F43F5E" />
        <circle cx="22" cy="11" r="4" fill="#F59E0B" />
        <circle cx="10" cy="21" r="4" fill="#10B981" />
        <circle cx="22" cy="21" r="4" fill="#3B82F6" />
      </svg>
    );
  }

  return (
    <div className={clsx("flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" className="h-full shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="6" fill="#8B5CF6" />
        <circle cx="10" cy="11" r="4" fill="#F43F5E" />
        <circle cx="22" cy="11" r="4" fill="#F59E0B" />
        <circle cx="10" cy="21" r="4" fill="#10B981" />
        <circle cx="22" cy="21" r="4" fill="#3B82F6" />
      </svg>
      <span className="text-lg font-bold tracking-tight text-text-primary">
        Color
        <span className="text-accent">Craft</span>
      </span>
    </div>
  );
}

export default Logo;
