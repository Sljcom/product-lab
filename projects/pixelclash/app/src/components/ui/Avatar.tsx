import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string | null;
  name?: string;
  /** Alias for name */
  displayName?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

function getInitials(name: string) { return name.slice(0, 2).toUpperCase(); }
function getColor(name: string) {
  const colors = ["bg-cyan/20 text-cyan", "bg-magenta/20 text-magenta", "bg-pixel-green/20 text-pixel-green", "bg-amber/20 text-amber", "bg-rank-master/20 text-rank-master"];
  return colors[name.charCodeAt(0) % colors.length] ?? colors[0];
}

export function Avatar({ src, name, displayName, size = "md", className }: AvatarProps) {
  const resolvedName = displayName ?? name ?? "?";
  const sizeClass = { xs: "w-6 h-6 text-[8px]", sm: "w-8 h-8 text-[10px]", md: "w-10 h-10 text-xs", lg: "w-14 h-14 text-sm", xl: "w-20 h-20 text-base" }[size];
  if (src) return <img src={src} alt={resolvedName} className={cn("rounded-full object-cover", sizeClass, className)} />;
  return (
    <div className={cn("rounded-full flex items-center justify-center font-pixel shrink-0", sizeClass, getColor(resolvedName), className)} aria-label={resolvedName}>
      {getInitials(resolvedName)}
    </div>
  );
}
