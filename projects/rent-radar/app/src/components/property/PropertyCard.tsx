import Link from 'next/link';
import { MapPin, Star, MessageSquare } from 'lucide-react';
import { getRatingColor, formatAddress } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import type { Property } from '@/types/app';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export default function PropertyCard({ property, className }: PropertyCardProps) {
  const rating = property.avgRating ?? 0;
  const ratingColor = getRatingColor(rating);
  const hasRating = property.reviewCount && property.reviewCount > 0;

  return (
    <Link href={`/property/${property.id}`} className="block group">
      <div
        className={cn(
          'bg-white rounded-card border border-mist shadow-card p-6',
          'transition-all duration-150 group-hover:shadow-card-hover group-hover:-translate-y-0.5',
          className
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Address */}
            <div className="flex items-start gap-2 mb-1">
              <MapPin className="size-4 text-haze shrink-0 mt-0.5" />
              <h3 className="font-heading font-semibold text-slate-dark text-body-lg leading-snug">
                {property.addressLine1}
              </h3>
            </div>
            <p className="text-sm text-haze ml-6 mb-3">
              {property.city}, {property.state} {property.zip}
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-3 ml-6 flex-wrap">
              {hasRating ? (
                <div className="flex items-center gap-1.5">
                  <Star className="size-4 fill-current" style={{ color: ratingColor }} />
                  <span className="font-heading font-bold text-sm" style={{ color: ratingColor }}>
                    {rating.toFixed(1)}
                  </span>
                  <span className="text-sm text-haze">({property.reviewCount} {property.reviewCount === 1 ? 'review' : 'reviews'})</span>
                </div>
              ) : (
                <Badge variant="muted">No reviews yet</Badge>
              )}
            </div>
          </div>

          {/* Rating bubble */}
          {hasRating && (
            <div
              className="shrink-0 h-14 w-14 rounded-card flex flex-col items-center justify-center font-heading font-bold"
              style={{ backgroundColor: `${ratingColor}15`, color: ratingColor }}
            >
              <span className="text-h3">{rating.toFixed(1)}</span>
              <span className="text-xs opacity-70">/5</span>
            </div>
          )}
        </div>

        {/* Category scores if available */}
        {hasRating && property.maintenanceScore !== undefined && (
          <div className="mt-4 pt-4 border-t border-mist ml-6 grid grid-cols-3 gap-3">
            <ScorePill label="Maintenance" score={property.maintenanceScore} />
            <ScorePill label="Deposit" score={property.depositScore ?? 0} />
            <ScorePill label="Communication" score={property.communicationScore ?? 0} />
          </div>
        )}
      </div>
    </Link>
  );
}

interface ScorePillProps {
  label: string;
  score: number;
}

function ScorePill({ label, score }: ScorePillProps) {
  const color = getRatingColor(score);
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-haze">{label}</span>
      <div className="flex items-center gap-1">
        <div className="h-1.5 flex-1 bg-pearl rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${(score / 5) * 100}%`, backgroundColor: color }}
          />
        </div>
        <span className="text-xs font-heading font-semibold" style={{ color }}>{score.toFixed(1)}</span>
      </div>
    </div>
  );
}
