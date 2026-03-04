import { NextRequest, NextResponse } from 'next/server';
import { DEMO_SEARCH_RESULTS } from '@/lib/demo-data';
import type { PropertySearchResponse } from '@/types/api';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get('q')?.trim() ?? '';

  if (!query || query.length < 2) {
    return NextResponse.json<PropertySearchResponse>({ results: [], total: 0 });
  }

  // DEMO_MODE: return filtered demo results
  if (process.env.DEMO_MODE === 'true') {
    const q = query.toLowerCase();
    const filtered = DEMO_SEARCH_RESULTS.filter(r =>
      r.label.toLowerCase().includes(q) ||
      r.sublabel.toLowerCase().includes(q)
    );
    return NextResponse.json<PropertySearchResponse>({
      results: filtered,
      total: filtered.length,
    });
  }

  // Production: query Supabase
  try {
    const { createServerClient } = await import('@/lib/supabase/server');
    const supabase = await createServerClient();

    const { data: properties, error } = await supabase
      .from('properties')
      .select(`
        id, address_line1, city, state, zip,
        reviews!inner(overall_rating)
      `)
      .or(`address_line1.ilike.%${query}%,city.ilike.%${query}%,zip.eq.${query}`)
      .limit(20);

    if (error) {
      console.error('Search error:', error);
      return NextResponse.json({ error: 'Search failed' }, { status: 500 });
    }

    const results = (properties ?? []).map((p: {
      id: string;
      address_line1: string;
      city: string;
      state: string;
      zip: string;
      reviews: Array<{ overall_rating: number }>;
    }) => {
      const ratings = p.reviews.map(r => r.overall_rating);
      const avg = ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : undefined;
      return {
        type: 'property' as const,
        id: p.id,
        label: p.address_line1,
        sublabel: `${p.city}, ${p.state} ${p.zip}`,
        avgRating: avg ? Math.round(avg * 10) / 10 : undefined,
        reviewCount: ratings.length,
      };
    });

    return NextResponse.json<PropertySearchResponse>({ results, total: results.length });
  } catch (err) {
    console.error('Unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
