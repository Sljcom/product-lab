import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

function Card({ children, className, hover = false, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-xl border border-brand-border bg-brand-surface p-6",
        hover && "cursor-pointer transition-all duration-200 hover:border-brand-text-muted hover:bg-brand-elevated",
        onClick && "cursor-pointer",
        className,
      )}
    >
      {children}
    </div>
  );
}

export default Card;
