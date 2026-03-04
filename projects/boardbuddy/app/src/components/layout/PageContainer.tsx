import clsx from "clsx";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}

function PageContainer({
  children,
  className,
  narrow = false,
}: PageContainerProps) {
  return (
    <main
      className={clsx(
        "mx-auto w-full flex-1 px-4 py-8",
        narrow ? "max-w-xl" : "max-w-5xl",
        className
      )}
    >
      {children}
    </main>
  );
}

export default PageContainer;
