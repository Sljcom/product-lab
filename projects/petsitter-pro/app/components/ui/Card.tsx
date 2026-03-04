import { clsx } from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
  as?: "div" | "article" | "section" | "li";
}

export default function Card({ children, className, padding = "md", hover, as: Tag = "div" }: CardProps) {
  return (
    <Tag
      className={clsx(
        "bg-white rounded-2xl shadow-card",
        {
          "p-0": padding === "none",
          "p-3": padding === "sm",
          "p-5": padding === "md",
          "p-6 sm:p-8": padding === "lg",
          "hover:shadow-card-hover transition-shadow duration-200 cursor-pointer": hover,
        },
        className
      )}
    >
      {children}
    </Tag>
  );
}
