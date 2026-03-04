import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PageContainer from '@/components/layout/PageContainer';
import PropertyCard from '@/components/property/PropertyCard';
import ReviewList from '@/components/reviews/ReviewList';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { StarRatingDisplay } from '@/components/reviews/StarRating';
import { DEMO_LANDLORDS, DEMO_PROPERTIES, DEMO_REVIEWS } from '@/lib/demo-data';
import { Building2, ShieldCheck, Calendar, MapPin } from 'lucide-react';
import type { Property, Review, Landlord } from '@/types/app';

interface LandlordPageProps {
  params: Promise<{ id: string }>;
}

interface LandlordData {
  landlord: Landlord;
  properties: Property[];
  reviews: Review[];
}

async function fetchLandlordData(id: string): Promise<LandlordData | null> {
  if (process.env.DEMO_MODE === 'true') {
    const landlord = DEMO_LANDLORDS.find(l => l.id === id);
    if (!landlord) return null;
    const properties = DEMO_PROPERTIES.filter(p => p.landlordId === id);
    const propertyIds = properties.map(p => p.id);
    const reviews = DEMO_REVIEWS.filter(
      r => propertyIds.includes(r.propertyId) && r.moderationStatus === 'approved'
    );
    return { landlord, properties, reviews };
  }

  try {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3002';
    const res = await fetch(`${appUrl}/api/landlords/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json() as LandlordData;
    return data;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: LandlordPageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await fetchLandlordData(id);
  if (!data) return { title: 'Landlord Not Found — RentRadar' };

  const { landlord } = data;
  const displayName = landlord.companyName ?? landlord.name;
  return {
    title: `${displayName} — Landlord Reviews — RentRadar`,
    description: `Read verified tenant reviews for ${displayName}. ${data.properties.length} properties, ${data.reviews.length} reviews.`,
    openGraph: {
      title: `${displayName} — RentRadar Landlord Profile`,
      description: `Tenant reviews for ${displayName}`,
      type: 'website',
    },
  };
}

export default async function LandlordPage({ params }: LandlordPageProps) {
  const { id } = await params;
  const data = await fetchLandlordData(id);

  if (!data) {
    notFound();
  }

  const { landlord, properties, reviews } = data;
  const displayName = landlord.companyName ?? landlord.name;

  return (
    <PageContainer>
      {/* Landlord header */}
      <div className="bg-white rounded-card border border-mist shadow-card p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start gap-4">
          {/* Icon */}
          <div className="size-16 rounded-card bg-sky-wash flex items-center justify-center flex-shrink-0">
            <Building2 className="size-8 text-radar-blue" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="font-heading text-h2 text-slate-dark">{displayName}</h1>
              {landlord.verified && (
                <Badge variant="success" className="flex items-center gap-1">
                  <ShieldCheck className="size-3" />
                  Verified Landlord
                </Badge>
              )}
            </div>

            {landlord.companyName && landlord.name !== landlord.companyName && (
              <p className="text-storm mb-2">{landlord.name}</p>
            )}

            <div className="flex flex-wrap items-center gap-4 text-sm text-haze">
              <span className="flex items-center gap-1.5">
                <Building2 className="size-4" />
                {properties.length} {properties.length === 1 ? 'property' : 'properties'}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" />
                {[...new Set(properties.map(p => p.city))].join(', ') || 'Unknown location'}
              </span>
              {landlord.claimedAt && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-4" />
                  Claimed {new Date(landlord.claimedAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
              )}
            </div>
          </div>

          {/* Aggregate rating */}
          {landlord.avgRating !== undefined && (
            <div className="flex-shrink-0 text-center bg-sky-wash rounded-card px-6 py-4">
              <p className="font-heading text-h1 text-slate-dark leading-none">{landlord.avgRating.toFixed(1)}</p>
              <StarRatingDisplay rating={landlord.avgRating} size="sm" className="justify-center mt-1" />
              <p className="text-xs text-haze mt-1">{reviews.length} reviews</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main: reviews */}
        <div className="lg:col-span-2">
          <h2 className="font-heading text-h3 text-slate-dark mb-4 section-accent">
            {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
          </h2>

          {reviews.length > 0 ? (
            <ReviewList reviews={reviews} />
          ) : (
            <div className="bg-white rounded-card border border-mist shadow-card p-8 text-center">
              <Building2 className="size-12 text-haze mx-auto mb-3" />
              <h3 className="font-heading text-h4 text-slate-dark mb-2">No reviews yet</h3>
              <p className="text-storm mb-4">Be the first to review a property managed by {displayName}.</p>
              <Link href="/review/new">
                <Button variant="primary">Write a Review</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Sidebar: properties */}
        <div>
          <h2 className="font-heading text-h3 text-slate-dark mb-4 section-accent">
            Properties ({properties.length})
          </h2>
          <div className="flex flex-col gap-4">
            {properties.length > 0 ? (
              properties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))
            ) : (
              <div className="bg-white rounded-card border border-mist p-4 text-sm text-haze">
                No properties listed yet.
              </div>
            )}
          </div>

          {/* Claim CTA for unclaimed landlords */}
          {!landlord.verified && !landlord.claimedAt && (
            <div className="mt-4 bg-amber-50 rounded-card border border-amber-200 p-4">
              <p className="text-sm font-heading font-semibold text-slate-dark mb-1">Are you this landlord?</p>
              <p className="text-xs text-storm mb-3">Claim this profile to respond to reviews and get verified.</p>
              <Link href="/auth/signup">
                <Button variant="secondary" size="sm" className="w-full">Claim this profile</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
