import clsx from "clsx";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Spinner({ size = "md", className }: SpinnerProps) {
  return (
    <div
      className={clsx(
        "animate-spin rounded-full border-2 border-gray-200 border-t-primary-600",
        {
          "size-4": size === "sm",
          "size-8": size === "md",
          "size-12": size === "lg",
        },
        className
      )}
      role="status"
      aria-label="Loading"
    />
  );
}
