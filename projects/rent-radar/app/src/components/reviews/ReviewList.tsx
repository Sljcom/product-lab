import ReviewCard from './ReviewCard';
import { ReviewCardSkeleton } from '@/components/ui/Skeleton';
import EmptySearch from '@/components/illustrations/EmptySearch';
import type { Review } from '@/types/app';
import Button from '@/components/ui/Button';
import Link from 'next/link';

interface ReviewListProps {
  reviews: Review[];
  loading?: boolean;
  propertyId?: string;
}

export default function ReviewList({ reviews, loading = false, propertyId }: ReviewListProps) {
  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <ReviewCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="flex flex-col items-center py-12 text-center">
        <EmptySearch className="w-48 h-auto mb-4" />
        <h3 className="font-heading text-h4 text-slate-dark mb-2">No reviews yet</h3>
        <p className="text-storm mb-6 max-w-sm">
          No one has reviewed this property yet. Be the first to help fellow renters!
        </p>
        {propertyId && (
          <Link href={`/review/new?property=${propertyId}`}>
            <Button variant="primary">Write the First Review</Button>
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {reviews.map(review => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
