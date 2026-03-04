import { NextRequest, NextResponse } from 'next/server';
import { DEMO_PROPERTIES, DEMO_REVIEWS, DEMO_LANDLORDS } from '@/lib/demo-data';
import type { PropertyDetailResponse } from '@/types/api';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // DEMO_MODE
  if (process.env.DEMO_MODE === 'true') {
    const property = DEMO_PROPERTIES.find(p => p.id === id);
    if (!property) {
      return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    }
    const reviews = DEMO_REVIEWS.filter(r => r.propertyId === id);
    const landlord = property.landlordId
      ? DEMO_LANDLORDS.find(l => l.id === property.landlordId) ?? null
      : null;

    return NextResponse.json<PropertyDetailResponse>({ property, reviews, landlord });
  }

  // Production: Supabase
  try {
    const { createServerClient } = await import('@/lib/supabase/server');
    const supabase = await createServerClient();

    const { data: property, error: propError } = await supabase
      .from('properties')
      .select('*')
      .eq('id', id)
      .single();

    if (propError || !property) {
      return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    }

    const { data: reviews } = await supabase
      .from('reviews')
      .select('*, review_photos(*), landlord_responses(*)')
      .eq('property_id', id)
      .eq('moderation_status', 'approved')
      .order('published_at', { ascending: false });

    return NextResponse.json<PropertyDetailResponse>({
      property: {
        id: property.id as string,
        addressLine1: property.address_line1 as string,
        city: property.city as string,
        state: property.state as string,
        zip: property.zip as string,
        country: property.country as string,
        lat: property.lat as number | null,
        lng: property.lng as number | null,
        landlordId: property.landlord_id as string | null,
        createdAt: property.created_at as string,
      },
      reviews: [],
      landlord: null,
    });
  } catch (err) {
    console.error('Property fetch error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
