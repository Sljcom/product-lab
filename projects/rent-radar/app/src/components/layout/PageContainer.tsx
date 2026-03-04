import { cn } from '@/lib/utils';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}

export default function PageContainer({ children, className, narrow = false }: PageContainerProps) {
  return (
    <main className={cn(
      'max-w-6xl mx-auto px-4 sm:px-6 py-8',
      narrow && 'max-w-2xl',
      className
    )}>
      {children}
    </main>
  );
}
