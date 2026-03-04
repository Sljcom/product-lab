import clsx from "clsx";

interface BadgeProps {
  label?: string;
  color?: "gray" | "violet" | "green" | "red" | "yellow" | "blue";
  size?: "sm" | "md";
  children?: React.ReactNode;
}

function Badge({ label, color = "gray", size = "sm", children }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full font-medium",
        {
          "px-2 py-0.5 text-xs": size === "sm",
          "px-3 py-1 text-sm": size === "md",
        },
        {
          "bg-gray-100 text-gray-700": color === "gray",
          "bg-violet-100 text-violet-700": color === "violet",
          "bg-green-100 text-green-700": color === "green",
          "bg-red-100 text-red-700": color === "red",
          "bg-yellow-100 text-yellow-700": color === "yellow",
          "bg-blue-100 text-blue-700": color === "blue",
        }
      )}
    >
      {children ?? label}
    </span>
  );
}

export default Badge;
