import clsx from "clsx";

const COLORS = [
  "bg-amber-600",
  "bg-blue-600",
  "bg-violet-600",
  "bg-green-600",
  "bg-pink-600",
  "bg-cyan-600",
  "bg-orange-600",
];

function getColor(username: string): string {
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COLORS[Math.abs(hash) % COLORS.length] ?? "bg-amber-600";
}

interface AvatarProps {
  username: string;
  size?: "sm" | "md";
}

function Avatar({ username, size = "md" }: AvatarProps) {
  const color = getColor(username);
  const initials = username.slice(0, 2).toUpperCase();

  return (
    <div
      className={clsx(
        "flex items-center justify-center rounded-full font-display font-semibold text-white",
        color,
        {
          "size-6 text-xs": size === "sm",
          "size-8 text-sm": size === "md",
        }
      )}
      aria-label={username}
    >
      {initials}
    </div>
  );
}

export default Avatar;
