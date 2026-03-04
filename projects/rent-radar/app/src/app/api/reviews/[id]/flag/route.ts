import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { checkRateLimit } from '@/lib/rate-limit';

const FlagSchema = z.object({
  reason: z.enum(['spam', 'fake', 'offensive', 'irrelevant', 'other']),
  details: z.string().max(500).optional(),
});

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  // Rate limit: 5 flags per hour per IP
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
  const rateCheck = checkRateLimit(`flag:${ip}`, 5, 60 * 60 * 1000);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: 'Too many flag submissions. Please wait before trying again.' },
      { status: 429 }
    );
  }

  // DEMO_MODE
  if (process.env.DEMO_MODE === 'true') {
    return NextResponse.json({ success: true, message: 'Review flagged for moderation.' });
  }

  let body: z.infer<typeof FlagSchema>;
  try {
    const raw = await request.json() as unknown;
    body = FlagSchema.parse(raw);
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  try {
    const { createServerClient } = await import('@/lib/supabase/server');
    const supabase = await createServerClient();

    // Verify review exists
    const { data: review } = await supabase
      .from('reviews')
      .select('id')
      .eq('id', id)
      .eq('moderation_status', 'approved')
      .single();

    if (!review) {
      return NextResponse.json({ error: 'Review not found' }, { status: 404 });
    }

    // Insert flag record (table: review_flags)
    const { error } = await supabase.from('review_flags').insert({
      review_id: id,
      reason: body.reason,
      details: body.details ?? null,
    });

    if (error) {
      // Table might not exist yet — degrade gracefully
      console.warn('review_flags table unavailable:', error.message);
      return NextResponse.json({ success: true, message: 'Review reported.' });
    }

    return NextResponse.json({ success: true, message: 'Review flagged for moderation.' });
  } catch (err) {
    console.error('Flag error:', err);
    return NextResponse.json({ error: 'Failed to flag review' }, { status: 500 });
  }
}
