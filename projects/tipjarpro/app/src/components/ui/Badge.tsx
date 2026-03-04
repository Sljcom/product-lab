import clsx from "clsx";

type BadgeVariant =
  | "default"
  | "indigo"
  | "amber"
  | "emerald"
  | "red"
  | "slate";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        {
          "bg-slate-100 text-slate-700": variant === "default",
          "bg-indigo-50 text-indigo-700": variant === "indigo",
          "bg-amber-100 text-amber-700": variant === "amber",
          "bg-emerald-50 text-emerald-700": variant === "emerald",
          "bg-red-50 text-red-700": variant === "red",
          "bg-slate-200 text-slate-600": variant === "slate",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
