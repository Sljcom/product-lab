import type { Metadata } from 'next';
import PageContainer from '@/components/layout/PageContainer';
import ReviewForm from '@/components/reviews/ReviewForm/ReviewForm';

export const metadata: Metadata = {
  title: 'Write a Review — RentRadar',
  description: 'Share your rental experience and help other renters make informed decisions.',
};

interface ReviewNewPageProps {
  searchParams: Promise<{ property?: string; address?: string }>;
}

export default async function ReviewNewPage({ searchParams }: ReviewNewPageProps) {
  const { property, address } = await searchParams;

  return (
    <PageContainer narrow>
      <div className="mb-8">
        <h1 className="font-heading text-h1 text-slate-dark mb-2">Write a Review</h1>
        <p className="text-storm">Your review is completely anonymous — only your tenancy period will be shown.</p>
      </div>

      <div className="bg-white rounded-card border border-mist shadow-card p-6 md:p-8">
        <ReviewForm initialPropertyId={property} initialAddress={address} />
      </div>
    </PageContainer>
  );
}
