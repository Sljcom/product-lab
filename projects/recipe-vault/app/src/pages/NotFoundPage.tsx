import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { NotFoundIllustration } from '@/components/illustrations/NotFoundIllustration';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-8">
          <NotFoundIllustration className="w-[200px] h-[200px]" />
        </div>

        <h1 className="text-3xl font-serif font-bold text-brand-text mb-3">
          This recipe got lost
        </h1>

        <p className="text-brand-text-secondary mb-8">
          The page you are looking for does not exist. It may have been moved or
          removed, or you may have mistyped the URL.
        </p>

        <Link to="/recipes">
          <Button size="lg">
            <ArrowLeft size={18} />
            Back to Recipes
          </Button>
        </Link>
      </div>
    </div>
  );
}
