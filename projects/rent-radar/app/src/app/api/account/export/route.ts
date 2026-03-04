import { NextRequest, NextResponse } from 'next/server';
import { DEMO_REVIEWS } from '@/lib/demo-data';
import type { DataExportResponse } from '@/types/api';

export async function GET(_request: NextRequest) {
  // DEMO_MODE
  if (process.env.DEMO_MODE === 'true') {
    return NextResponse.json<DataExportResponse>({
      exportedAt: new Date().toISOString(),
      reviews: DEMO_REVIEWS.slice(0, 2),
      savedProperties: [
        { propertyId: 'prop-001', address: '2847 N Clark St, Chicago, IL 60657' },
      ],
    });
  }

  const { createServerClient } = await import('@/lib/supabase/server');
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('user_id', user.id);

  const { data: saved } = await supabase
    .from('saved_properties')
    .select('property_id, properties(address_line1, city, state, zip)')
    .eq('user_id', user.id);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const savedTyped = (saved ?? []) as any[];
  return NextResponse.json<DataExportResponse>({
    exportedAt: new Date().toISOString(),
    reviews: [],
    savedProperties: savedTyped.map((s: { property_id: string; properties: { address_line1: string; city: string; state: string; zip: string } | null }) => ({
      propertyId: s.property_id as string,
      address: s.properties
        ? `${s.properties.address_line1}, ${s.properties.city}, ${s.properties.state} ${s.properties.zip}`
        : s.property_id as string,
    })),
  });
}
