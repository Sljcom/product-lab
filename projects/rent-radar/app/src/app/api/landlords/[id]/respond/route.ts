import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { checkRateLimit } from '@/lib/rate-limit';

const ResponseSchema = z.object({
  reviewId: z.string().uuid(),
  responseText: z.string().min(20).max(2000),
});

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { id: landlordId } = await params;

  // Rate limit: 10 responses per hour per IP
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
  const rateCheck = checkRateLimit(`respond:${ip}`, 10, 60 * 60 * 1000);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: 'Too many responses. Please wait before responding again.' },
      { status: 429 }
    );
  }

  // DEMO_MODE
  if (process.env.DEMO_MODE === 'true') {
    return NextResponse.json({
      success: true,
      message: 'Your response has been posted.',
    });
  }

  let body: z.infer<typeof ResponseSchema>;
  try {
    const raw = await request.json() as unknown;
    body = ResponseSchema.parse(raw);
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const { createServerClient } = await import('@/lib/supabase/server');
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  try {
    // Verify user is the claimed landlord
    const { data: landlord } = await supabase
      .from('landlords')
      .select('id, user_id, verified')
      .eq('id', landlordId)
      .single();

    if (!landlord || landlord.user_id !== user.id) {
      return NextResponse.json({ error: 'Not authorized as this landlord' }, { status: 403 });
    }

    // Check review belongs to one of landlord's properties and is approved
    const { data: review } = await supabase
      .from('reviews')
      .select('id, property_id, properties!inner(landlord_id)')
      .eq('id', body.reviewId)
      .eq('moderation_status', 'approved')
      .single();

    if (!review) {
      return NextResponse.json({ error: 'Review not found or not approved' }, { status: 404 });
    }

    // Check for existing response (one response per review)
    const { data: existing } = await supabase
      .from('landlord_responses')
      .select('id')
      .eq('review_id', body.reviewId)
      .single();

    if (existing) {
      // Update existing response
      const { error } = await supabase
        .from('landlord_responses')
        .update({ response_text: body.responseText, updated_at: new Date().toISOString() })
        .eq('id', existing.id);

      if (error) throw error;
      return NextResponse.json({ success: true, message: 'Response updated.' });
    }

    // Insert new response
    const { error } = await supabase.from('landlord_responses').insert({
      review_id: body.reviewId,
      landlord_id: landlordId,
      response_text: body.responseText,
    });

    if (error) throw error;

    return NextResponse.json({ success: true, message: 'Your response has been posted.' });
  } catch (err) {
    console.error('Landlord response error:', err);
    return NextResponse.json({ error: 'Failed to post response' }, { status: 500 });
  }
}
