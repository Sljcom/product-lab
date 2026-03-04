import clsx from "clsx";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

function Logo({ className = "h-8", iconOnly = false }: LogoProps) {
  if (iconOnly) {
    return (
      <svg viewBox="0 0 32 32" className={clsx(className, "text-primary dark:text-dark-primary")} fill="none">
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" opacity="0.3" />
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="2" opacity="0.7" />
        <circle cx="16" cy="16" r="2.5" fill="currentColor" />
      </svg>
    );
  }

  return (
    <div className={clsx("flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" className="h-full text-primary dark:text-[#2DD4A8]" fill="none">
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" opacity="0.3" />
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="2" opacity="0.7" />
        <circle cx="16" cy="16" r="2.5" fill="currentColor" />
      </svg>
      <span className="font-heading text-xl font-bold text-text-primary dark:text-[#EDEDEF]">
        Focus<span className="text-primary dark:text-[#2DD4A8]">Drift</span>
      </span>
    </div>
  );
}

export default Logo;
