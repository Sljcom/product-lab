import { MapPin, Building2 } from 'lucide-react';
import { StarRatingDisplay } from '@/components/reviews/StarRating';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import type { Property, Landlord } from '@/types/app';
import Link from 'next/link';
import { getRatingLabel } from '@/lib/utils';

interface PropertyHeaderProps {
  property: Property;
  landlord: Landlord | null;
}

export default function PropertyHeader({ property, landlord }: PropertyHeaderProps) {
  const hasRating = (property.reviewCount ?? 0) > 0;
  const ratingLabel = hasRating && property.avgRating ? getRatingLabel(property.avgRating) : null;

  return (
    <div className="bg-white rounded-card border border-mist shadow-card p-6 md:p-8 mb-6">
      <div className="flex flex-col md:flex-row md:items-start gap-6">
        {/* Address block */}
        <div className="flex-1">
          <div className="flex items-start gap-2 mb-2">
            <Building2 className="size-6 text-radar-blue shrink-0 mt-0.5" />
            <h1 className="font-heading text-h1 text-slate-dark leading-tight">
              {property.addressLine1}
            </h1>
          </div>
          <div className="flex items-center gap-1.5 ml-8 mb-4 text-storm">
            <MapPin className="size-4 text-haze" />
            <span className="text-body">{property.city}, {property.state} {property.zip}</span>
          </div>

          {/* Rating summary */}
          {hasRating && property.avgRating ? (
            <div className="ml-8 flex items-center gap-3 flex-wrap">
              <StarRatingDisplay rating={property.avgRating} size="lg" showNumber />
              <Badge variant="muted">{property.reviewCount} {property.reviewCount === 1 ? 'review' : 'reviews'}</Badge>
              {ratingLabel && (
                <Badge
                  variant={
                    property.avgRating >= 4.5 ? 'success' :
                    property.avgRating >= 3.5 ? 'blue' :
                    property.avgRating >= 2.5 ? 'warning' :
                    'danger'
                  }
                >
                  {ratingLabel}
                </Badge>
              )}
            </div>
          ) : (
            <div className="ml-8">
              <Badge variant="muted">No reviews yet — be the first!</Badge>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="flex flex-col gap-2 shrink-0">
          <Link href={`/review/new?property=${property.id}`}>
            <Button variant="primary" size="lg" className="w-full md:w-auto">
              Write a Review
            </Button>
          </Link>
          {landlord && (
            <Link href={`/landlord/${landlord.id}`}>
              <Button variant="secondary" size="sm" className="w-full md:w-auto">
                View Landlord Profile
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Landlord info strip */}
      {landlord && (
        <div className="mt-6 pt-4 border-t border-mist flex items-center gap-2 text-sm text-storm">
          <Building2 className="size-4 text-haze" />
          <span>Managed by </span>
          <Link href={`/landlord/${landlord.id}`} className="text-radar-blue hover:text-deep-radar font-semibold transition-colors">
            {landlord.companyName ?? landlord.name}
          </Link>
          {landlord.verified && (
            <Badge variant="success" size="sm">Verified Landlord</Badge>
          )}
        </div>
      )}
    </div>
  );
}
