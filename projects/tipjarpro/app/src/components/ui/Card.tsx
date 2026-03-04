import clsx from "clsx";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({
  children,
  className,
  hover = false,
  padding = "md",
  ...rest
}: CardProps) {
  return (
    <div
      {...rest}
      className={clsx(
        "bg-white border border-slate-200 rounded-2xl shadow-card",
        {
          "hover:shadow-card-hover transition-shadow duration-200 cursor-pointer":
            hover,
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
