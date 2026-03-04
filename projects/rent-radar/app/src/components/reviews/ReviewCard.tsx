'use client';

import { useState } from 'react';
import { Flag, ChevronDown, ChevronUp } from 'lucide-react';
import { formatDate, truncate } from '@/lib/utils';
import { StarRatingDisplay } from './StarRating';
import VerifiedBadge from './VerifiedBadge';
import Badge from '@/components/ui/Badge';
import type { Review } from '@/types/app';

interface ReviewCardProps {
  review: Review;
  showPropertyAddress?: boolean;
  onFlag?: (reviewId: string) => void;
}

export default function ReviewCard({ review, showPropertyAddress = false, onFlag }: ReviewCardProps) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.reviewText.length > 280;
  const displayText = isLong && !expanded ? truncate(review.reviewText, 280) : review.reviewText;

  const tenureLabel = review.isCurrent
    ? `Current tenant since ${formatDate(review.tenancyStart)}`
    : `Tenant ${formatDate(review.tenancyStart)} – ${review.tenancyEnd ? formatDate(review.tenancyEnd) : 'present'}`;

  return (
    <article className="bg-white rounded-card border border-mist shadow-card p-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <StarRatingDisplay rating={review.overallRating} showNumber size="md" />
          {review.isVerified && <VerifiedBadge animated />}
        </div>
        <div className="flex items-center gap-2 text-sm text-haze shrink-0">
          <span>{review.publishedAt ? formatDate(review.publishedAt) : formatDate(review.createdAt)}</span>
          {onFlag && (
            <button
              onClick={() => onFlag(review.id)}
              className="p-1 hover:text-storm rounded-btn hover:bg-pearl transition-colors"
              aria-label="Flag review"
            >
              <Flag className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Tenure */}
      <p className="text-xs text-haze mb-3">{tenureLabel}</p>

      {/* Review text */}
      <p className="text-body text-storm leading-relaxed mb-3">{displayText}</p>
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-sm text-radar-blue hover:text-deep-radar font-heading font-semibold transition-colors mb-3"
        >
          {expanded ? (
            <><ChevronUp className="size-4" />Show less</>
          ) : (
            <><ChevronDown className="size-4" />Read more</>
          )}
        </button>
      )}

      {/* Category scores */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-mist">
        <MiniScore label="Maintenance" rating={review.maintenanceRating} />
        <MiniScore label="Communication" rating={review.communicationRating} />
        <MiniScore label="Deposit" rating={review.depositRating} />
        <MiniScore label="Condition" rating={review.conditionRating} />
      </div>

      {/* Photos */}
      {review.photos && review.photos.length > 0 && (
        <div className="flex gap-2 mt-4 flex-wrap">
          {review.photos.map(photo => (
            <img
              key={photo.id}
              src={photo.publicUrl ?? photo.storagePath}
              alt="Review photo"
              className="h-20 w-20 object-cover rounded-md border border-mist"
            />
          ))}
        </div>
      )}

      {/* Landlord response */}
      {review.landlordResponse && (
        <div className="mt-4 pt-4 border-t border-mist bg-sky-wash rounded-card p-4">
          <p className="text-xs font-heading font-semibold text-radar-blue mb-1">Response from Landlord</p>
          <p className="text-sm text-storm">{review.landlordResponse.responseText}</p>
          <p className="text-xs text-haze mt-1">{formatDate(review.landlordResponse.createdAt)}</p>
        </div>
      )}
    </article>
  );
}

interface MiniScoreProps {
  label: string;
  rating: number;
}

function MiniScore({ label, rating }: MiniScoreProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-haze">{label}</span>
      <StarRatingDisplay rating={rating} size="sm" />
    </div>
  );
}
