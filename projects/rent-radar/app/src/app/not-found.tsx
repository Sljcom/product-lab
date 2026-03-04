import Link from 'next/link';
import NotFound from '@/components/illustrations/NotFound';
import Button from '@/components/ui/Button';
import PageContainer from '@/components/layout/PageContainer';

export default function NotFoundPage() {
  return (
    <PageContainer>
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <NotFound className="w-64 h-auto mb-6" />
        <h1 className="font-heading text-h1 text-slate-dark mb-3">This page moved out</h1>
        <p className="text-storm max-w-md mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Try searching for a property instead.
        </p>
        <div className="flex gap-3">
          <Link href="/">
            <Button variant="secondary">Go home</Button>
          </Link>
          <Link href="/search">
            <Button variant="primary">Search properties</Button>
          </Link>
        </div>
      </div>
    </PageContainer>
  );
}
