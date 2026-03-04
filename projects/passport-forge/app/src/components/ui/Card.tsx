import clsx from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

function Card({ children, className, hover = false, padding = "md" }: CardProps) {
  const paddingStyles = {
    sm: "p-3",
    md: "p-5",
    lg: "p-6",
  };

  return (
    <div
      className={clsx(
        "bg-white border border-cloud rounded-card shadow-card",
        hover && "transition-all duration-200 hover:shadow-card-hover hover:-translate-y-px",
        paddingStyles[padding],
        className,
      )}
    >
      {children}
    </div>
  );
}

export default Card;
