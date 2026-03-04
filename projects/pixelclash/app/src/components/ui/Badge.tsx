import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "cyan" | "magenta" | "green" | "amber" | "red" | "ash" | "default";
  size?: "sm" | "md";
  rankColor?: string;
  className?: string;
}

export function Badge({ children, variant = "ash", size = "md", rankColor, className }: BadgeProps) {
  const variantClass = {
    cyan: "bg-cyan/15 text-cyan border-cyan/30",
    magenta: "bg-magenta/15 text-magenta border-magenta/30",
    green: "bg-pixel-green/15 text-pixel-green border-pixel-green/30",
    amber: "bg-amber/15 text-amber border-amber/30",
    red: "bg-hot-red/15 text-hot-red border-hot-red/30",
    ash: "bg-slate text-ash border-dim",
    default: "bg-slate text-ash border-dim",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-pixel rounded-md border font-normal leading-none",
        size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-1 text-[10px]",
        variantClass,
        className
      )}
      style={rankColor ? { color: rankColor, backgroundColor: rankColor + "22", borderColor: rankColor + "44" } : undefined}
    >
      {children}
    </span>
  );
}
