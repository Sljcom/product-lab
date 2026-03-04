import { clsx } from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export function Card({ children, className, hover = false, padding = "md" }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-stone-100 bg-white",
        "shadow-[0_1px_4px_0_rgb(28,25,23,0.06),0_4px_12px_-2px_rgb(28,25,23,0.08)]",
        hover && "transition-shadow duration-200 hover:shadow-[0_4px_16px_-2px_rgb(28,25,23,0.12),0_8px_24px_-4px_rgb(28,25,23,0.08)]",
        {
          "p-0": padding === "none",
          "p-4": padding === "sm",
          "p-6": padding === "md",
          "p-8": padding === "lg",
        },
        className
      )}
    >
      {children}
    </div>
  );
}
