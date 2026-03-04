import type { Metadata } from 'next';
import PageContainer from '@/components/layout/PageContainer';
import EmptyDashboard from '@/components/illustrations/EmptyDashboard';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { DEMO_REVIEWS, DEMO_PROPERTIES } from '@/lib/demo-data';
import { formatDate } from '@/lib/utils';
import { StarRatingDisplay } from '@/components/reviews/StarRating';
import Badge from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'Dashboard — RentRadar',
};

export default async function DashboardPage() {
  // In production: fetch user's reviews from Supabase
  // For demo: show sample reviews
  const isDemoMode = process.env.DEMO_MODE === 'true';
  const myReviews = isDemoMode ? DEMO_REVIEWS.slice(0, 2) : [];

  return (
    <PageContainer>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-h1 text-slate-dark">My Dashboard</h1>
        <Link href="/review/new">
          <Button variant="primary">Write a Review</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reviews */}
        <div className="lg:col-span-2">
          <h2 className="font-heading text-h3 text-slate-dark mb-4 section-accent">My Reviews</h2>

          {myReviews.length === 0 ? (
            <div className="bg-white rounded-card border border-mist shadow-card p-8 flex flex-col items-center text-center">
              <EmptyDashboard className="w-48 h-auto mb-4" />
              <h3 className="font-heading text-h4 text-slate-dark mb-2">No reviews yet</h3>
              <p className="text-storm mb-4 max-w-xs">Share your rental experience and help fellow renters make better decisions.</p>
              <Link href="/review/new">
                <Button variant="primary">Write your first review</Button>
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {myReviews.map(review => {
                const property = DEMO_PROPERTIES.find(p => p.id === review.propertyId);
                return (
                  <div key={review.id} className="bg-white rounded-card border border-mist shadow-card p-6">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <p className="font-heading font-semibold text-slate-dark">
                          {property?.addressLine1 ?? 'Unknown property'}
                        </p>
                        <p className="text-sm text-haze">{property ? `${property.city}, ${property.state}` : ''}</p>
                      </div>
                      <Badge
                        variant={
                          review.moderationStatus === 'approved' ? 'success' :
                          review.moderationStatus === 'rejected' ? 'danger' : 'warning'
                        }
                      >
                        {review.moderationStatus}
                      </Badge>
                    </div>
                    <StarRatingDisplay rating={review.overallRating} size="sm" showNumber />
                    <p className="text-sm text-storm mt-2 line-clamp-2">{review.reviewText}</p>
                    <p className="text-xs text-haze mt-2">{formatDate(review.createdAt)}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-card border border-mist shadow-card p-6">
            <h3 className="font-heading text-h4 text-slate-dark mb-4">Quick links</h3>
            <div className="flex flex-col gap-2">
              <Link href="/search">
                <Button variant="secondary" className="w-full justify-start">Search properties</Button>
              </Link>
              <Link href="/account">
                <Button variant="secondary" className="w-full justify-start">Account settings</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
