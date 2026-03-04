import clsx from "clsx";

interface BadgeProps {
  label: string;
  variant?: "default" | "success" | "warning" | "pro";
}

export function Badge({ label, variant = "default" }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        {
          "bg-gray-100 text-gray-700": variant === "default",
          "bg-emerald-100 text-emerald-700": variant === "success",
          "bg-amber-100 text-amber-700": variant === "warning",
          "bg-purple-100 text-purple-700": variant === "pro",
        }
      )}
    >
      {label}
    </span>
  );
}
