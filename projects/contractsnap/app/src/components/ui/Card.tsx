import clsx from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
  as?: "div" | "article" | "section";
}

function Card({ children, className, hover = false, padding = "md", as: Component = "div" }: CardProps) {
  return (
    <Component
      className={clsx(
        "bg-white border border-slate-200 rounded-xl shadow-sm",
        hover && "hover:shadow-md hover:border-teal-200 transition-all cursor-pointer",
        {
          "p-4": padding === "sm",
          "p-6": padding === "md",
          "p-8": padding === "lg",
        },
        className
      )}
    >
      {children}
    </Component>
  );
}

export default Card;
