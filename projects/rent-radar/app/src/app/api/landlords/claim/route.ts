import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { checkRateLimit } from '@/lib/rate-limit';

const ClaimSchema = z.object({
  propertyId: z.string().uuid(),
  landlordName: z.string().min(2).max(100),
  companyName: z.string().max(200).optional(),
  verificationNote: z.string().max(1000).optional(),
});

export async function POST(request: NextRequest) {
  // Rate limit: 3 claims per hour per IP
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
  const rateCheck = checkRateLimit(`claim:${ip}`, 3, 60 * 60 * 1000);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: 'Too many claim requests. Please wait before trying again.' },
      { status: 429 }
    );
  }

  // DEMO_MODE
  if (process.env.DEMO_MODE === 'true') {
    return NextResponse.json({
      success: true,
      message: 'Claim request received. Our team will review it within 3–5 business days.',
    });
  }

  let body: z.infer<typeof ClaimSchema>;
  try {
    const raw = await request.json() as unknown;
    body = ClaimSchema.parse(raw);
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
    // Check user is a landlord account type
    const { data: userProfile } = await supabase
      .from('users')
      .select('account_type')
      .eq('id', user.id)
      .single();

    if (!userProfile || userProfile.account_type !== 'landlord') {
      return NextResponse.json(
        { error: 'Only landlord accounts can claim properties' },
        { status: 403 }
      );
    }

    // Check property exists
    const { data: property } = await supabase
      .from('properties')
      .select('id, landlord_id')
      .eq('id', body.propertyId)
      .single();

    if (!property) {
      return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    }

    if (property.landlord_id) {
      return NextResponse.json(
        { error: 'This property has already been claimed' },
        { status: 409 }
      );
    }

    // Create landlord record (pending verification)
    const { data: landlord, error: landlordError } = await supabase
      .from('landlords')
      .insert({
        name: body.landlordName,
        company_name: body.companyName ?? null,
        user_id: user.id,
        verified: false,
        claimed_at: new Date().toISOString(),
        verification_note: body.verificationNote ?? null,
      })
      .select('id')
      .single();

    if (landlordError || !landlord) {
      throw new Error('Failed to create landlord record');
    }

    // Link landlord to property
    await supabase
      .from('properties')
      .update({ landlord_id: landlord.id })
      .eq('id', body.propertyId);

    return NextResponse.json({
      success: true,
      landlordId: landlord.id,
      message: 'Claim request received. Our team will review it within 3–5 business days.',
    });
  } catch (err) {
    console.error('Claim error:', err);
    return NextResponse.json({ error: 'Failed to process claim' }, { status: 500 });
  }
}
