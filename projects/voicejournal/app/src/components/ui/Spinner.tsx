import clsx from "clsx";
import { Loader2 } from "lucide-react";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

function Spinner({ size = "md", className }: SpinnerProps) {
  return (
    <Loader2
      className={clsx(
        "animate-spin text-indigo-600",
        {
          "size-4": size === "sm",
          "size-6": size === "md",
          "size-10": size === "lg",
        },
        className
      )}
    />
  );
}

export default Spinner;
