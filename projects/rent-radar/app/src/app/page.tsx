import type { Metadata } from 'next';
import Link from 'next/link';
import SearchBar from '@/components/search/SearchBar';
import HeroIllustration from '@/components/illustrations/HeroIllustration';
import PropertyCard from '@/components/property/PropertyCard';
import Button from '@/components/ui/Button';
import { DEMO_PROPERTIES } from '@/lib/demo-data';
import { ShieldCheck, Star, Building2, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'RentRadar — Know Your Landlord Before You Sign',
  description: 'Verified reviews of landlords and rental properties from real tenants. Search by address, ZIP code, or landlord name.',
};

export default function HomePage() {
  const featuredProperties = DEMO_PROPERTIES.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-white border-b border-mist">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 max-w-lg">
              <div className="inline-flex items-center gap-2 bg-sky-wash rounded-full px-4 py-1.5 mb-6">
                <ShieldCheck className="size-4 text-radar-blue" />
                <span className="text-sm font-heading font-semibold text-radar-blue">Verified tenant reviews</span>
              </div>
              <h1 className="font-heading text-display text-slate-dark leading-tight mb-4">
                Know your landlord<br />
                <span className="text-radar-blue">before you sign</span>
              </h1>
              <p className="text-body-lg text-storm mb-8">
                Verified reviews from real tenants. Search any address, building, or property management company — and never move into a nightmare again.
              </p>

              {/* Search bar */}
              <SearchBar size="hero" className="max-w-xl" />

              <p className="text-sm text-haze mt-3">
                Trusted by renters in 50+ cities — always free to read reviews
              </p>
            </div>

            {/* Hero illustration */}
            <div className="hidden md:block flex-1 max-w-md">
              <HeroIllustration className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-radar-blue text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-heading font-bold text-h2">44M+</p>
              <p className="text-sm opacity-80">US renters</p>
            </div>
            <div>
              <p className="font-heading font-bold text-h2">100%</p>
              <p className="text-sm opacity-80">Anonymous reviews</p>
            </div>
            <div>
              <p className="font-heading font-bold text-h2">Free</p>
              <p className="text-sm opacity-80">Always free to read</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="font-heading text-h2 text-slate-dark text-center mb-10">
          How RentRadar works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: Building2,
              title: 'Search any address',
              description: 'Type an address, ZIP code, or landlord name. Find the property you\'re considering.',
              color: 'text-radar-blue',
              bg: 'bg-sky-wash',
            },
            {
              icon: Star,
              title: 'Read real reviews',
              description: 'Verified tenant reviews covering maintenance, deposit handling, communication, and property condition.',
              color: 'text-amber-alert',
              bg: 'bg-amber-50',
            },
            {
              icon: ShieldCheck,
              title: 'Verify your own',
              description: 'Share your experience anonymously. Upload a redacted lease page to get a Verified Tenant badge.',
              color: 'text-verified-green',
              bg: 'bg-mint-wash',
            },
          ].map(item => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white rounded-card border border-mist shadow-card p-6">
                <div className={`size-12 rounded-card ${item.bg} flex items-center justify-center mb-4`}>
                  <Icon className={`size-6 ${item.color}`} />
                </div>
                <h3 className="font-heading text-h4 text-slate-dark mb-2">{item.title}</h3>
                <p className="text-body text-storm">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured properties */}
      <section className="bg-white border-t border-mist">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading text-h2 text-slate-dark">Recently reviewed</h2>
              <p className="text-storm mt-1">Properties with the latest tenant reviews</p>
            </div>
            <Link href="/search">
              <Button variant="ghost" size="sm">View all</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-radar-blue rounded-card p-8 md:p-12 text-center text-white">
          <TrendingUp className="size-10 mx-auto mb-4 opacity-80" />
          <h2 className="font-heading text-h1 mb-3">Had a good (or bad) landlord?</h2>
          <p className="text-body-lg opacity-90 mb-6 max-w-lg mx-auto">
            Share your experience anonymously. Help the next renter avoid the nightmare — or find a great landlord.
          </p>
          <Link href="/review/new">
            <button className="bg-white text-radar-blue font-heading font-bold px-8 py-3 rounded-btn hover:bg-sky-wash transition-colors text-body-lg">
              Write a Review
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
