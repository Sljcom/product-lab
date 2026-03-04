import type { Metadata } from 'next';
import SearchBar from '@/components/search/SearchBar';
import PropertyCard from '@/components/property/PropertyCard';
import EmptySearch from '@/components/illustrations/EmptySearch';
import PageContainer from '@/components/layout/PageContainer';
import { DEMO_PROPERTIES, DEMO_SEARCH_RESULTS } from '@/lib/demo-data';
import { SearchResultsSkeleton } from '@/components/ui/Skeleton';
import type { Property } from '@/types/app';

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  return {
    title: q ? `"${q}" — RentRadar Search` : 'Search Rental Properties — RentRadar',
    description: q ? `Landlord reviews for "${q}" — find verified tenant reviews.` : 'Search rental properties and landlords by address, ZIP, or name.',
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? '';

  // Server-side search (SSR for SEO)
  let results: Property[] = [];
  if (query) {
    if (process.env.DEMO_MODE === 'true') {
      const q_lower = query.toLowerCase();
      results = DEMO_PROPERTIES.filter(p =>
        p.addressLine1.toLowerCase().includes(q_lower) ||
        p.city.toLowerCase().includes(q_lower) ||
        p.zip.includes(q_lower)
      );
    }
    // Production: query Supabase server-side here
  }

  return (
    <PageContainer>
      {/* Search header */}
      <div className="mb-8">
        <h1 className="font-heading text-h2 text-slate-dark mb-4">
          {query ? `Results for "${query}"` : 'Search Properties & Landlords'}
        </h1>
        <SearchBar className="max-w-2xl" />
      </div>

      {/* Results */}
      {!query ? (
        <div className="text-center py-12">
          <p className="text-storm text-body-lg">Start typing to search for properties and landlords</p>
        </div>
      ) : results.length > 0 ? (
        <div>
          <p className="text-sm text-haze mb-4">
            Found {results.length} {results.length === 1 ? 'result' : 'results'}
          </p>
          <div className="flex flex-col gap-4">
            {results.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center py-12 text-center">
          <EmptySearch className="w-56 h-auto mb-6" />
          <h2 className="font-heading text-h3 text-slate-dark mb-2">No results found</h2>
          <p className="text-storm max-w-md mb-2">
            No reviews yet for &ldquo;{query}&rdquo; — but you can be the first!
          </p>
          <p className="text-sm text-haze">
            Try a different address, ZIP code, or landlord name.
          </p>
        </div>
      )}
    </PageContainer>
  );
}
