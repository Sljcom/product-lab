import clsx from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

function Card({ children, className, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        "rounded-2xl border border-gray-200 bg-white p-4 shadow-sm",
        onClick && "cursor-pointer hover:border-gray-300 hover:shadow-md transition-shadow",
        className
      )}
    >
      {children}
    </div>
  );
}

export default Card;
