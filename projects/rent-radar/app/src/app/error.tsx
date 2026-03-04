'use client';

import ErrorState from '@/components/illustrations/ErrorState';
import Button from '@/components/ui/Button';
import PageContainer from '@/components/layout/PageContainer';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PageContainer>
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <ErrorState className="w-64 h-auto mb-6" />
        <h1 className="font-heading text-h1 text-slate-dark mb-3">Something went wrong</h1>
        <p className="text-storm max-w-md mb-8">
          We&apos;re on it. In the meantime, try refreshing the page or going back.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => window.history.back()}>Go back</Button>
          <Button variant="primary" onClick={reset}>Try again</Button>
        </div>
      </div>
    </PageContainer>
  );
}
