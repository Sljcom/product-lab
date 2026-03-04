import clsx from "clsx";

interface PlayerAvatarProps {
  name: string;
  color: string;
  size?: "sm" | "md" | "lg";
  isDisconnected?: boolean;
  isCurrentTurn?: boolean;
}

function PlayerAvatar({
  name,
  color,
  size = "md",
  isDisconnected = false,
  isCurrentTurn = false,
}: PlayerAvatarProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);

  return (
    <div
      className={clsx(
        "relative inline-flex items-center justify-center rounded-full font-bold text-white",
        {
          "h-8 w-8 text-xs": size === "sm",
          "h-10 w-10 text-sm": size === "md",
          "h-14 w-14 text-lg": size === "lg",
        },
        isDisconnected && "opacity-50",
        isCurrentTurn && "ring-3 ring-amber-400 ring-offset-2"
      )}
      style={{ backgroundColor: color }}
      title={name}
    >
      {initials}
      {isDisconnected && (
        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-slate-400" />
      )}
    </div>
  );
}

export default PlayerAvatar;
