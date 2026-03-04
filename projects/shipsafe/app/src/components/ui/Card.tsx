import { cn } from "@/lib/utils";

interface CardProps {
  className?: string;
  hover?: boolean;
  children: React.ReactNode;
}

export function Card({ className, hover = false, children }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-card",
        hover && "transition-shadow hover:shadow-card-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
