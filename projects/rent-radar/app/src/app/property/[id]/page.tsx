import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PropertyHeader from '@/components/property/PropertyHeader';
import PropertyStats from '@/components/property/PropertyStats';
import ReviewList from '@/components/reviews/ReviewList';
import PageContainer from '@/components/layout/PageContainer';
import { DEMO_PROPERTIES, DEMO_REVIEWS, DEMO_LANDLORDS } from '@/lib/demo-data';
import type { Property, Review, Landlord } from '@/types/app';

interface PropertyPageProps {
  params: Promise<{ id: string }>;
}

async function fetchPropertyData(id: string): Promise<{ property: Property; reviews: Review[]; landlord: Landlord | null } | null> {
  if (process.env.DEMO_MODE === 'true') {
    const property = DEMO_PROPERTIES.find(p => p.id === id);
    if (!property) return null;
    const reviews = DEMO_REVIEWS.filter(r => r.propertyId === id);
    const landlord = property.landlordId
      ? DEMO_LANDLORDS.find(l => l.id === property.landlordId) ?? null
      : null;
    return { property, reviews, landlord };
  }

  // Production: fetch from API
  try {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3002';
    const res = await fetch(`${appUrl}/api/properties/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json() as { property: Property; reviews: Review[]; landlord: Landlord | null };
    return data;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await fetchPropertyData(id);
  if (!data) return { title: 'Property Not Found — RentRadar' };

  const { property } = data;
  const address = `${property.addressLine1}, ${property.city}, ${property.state}`;
  return {
    title: `${address} — ${property.reviewCount ?? 0} Reviews — RentRadar`,
    description: `Read ${property.reviewCount ?? 0} verified tenant reviews for ${address}. Ratings for maintenance, deposit, communication, and overall experience.`,
    openGraph: {
      title: `${address} — Landlord Reviews`,
      description: `${property.reviewCount ?? 0} verified tenant reviews`,
      type: 'website',
    },
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { id } = await params;
  const data = await fetchPropertyData(id);

  if (!data) {
    notFound();
  }

  const { property, reviews, landlord } = data;

  return (
    <PageContainer>
      <PropertyHeader property={property} landlord={landlord} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main: reviews */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-h3 text-slate-dark section-accent">
              {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
            </h2>
          </div>
          <ReviewList reviews={reviews} propertyId={property.id} />
        </div>

        {/* Sidebar: stats + map */}
        <div className="flex flex-col gap-4">
          <PropertyStats property={property} />

          {property.lat && property.lng && (
            <div className="bg-white rounded-card border border-mist shadow-card overflow-hidden">
              <div className="p-4 border-b border-mist">
                <h3 className="font-heading text-h4 text-slate-dark">Location</h3>
              </div>
              {/* Map is client-side only */}
              <div className="h-48 bg-pearl flex items-center justify-center text-haze text-sm">
                Map loads in browser
              </div>
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
