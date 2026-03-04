import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rate-limit';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  // Rate limit: 2 verifications per hour per IP
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
  const rateCheck = checkRateLimit(`verify:${ip}`, 2, 60 * 60 * 1000);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: 'Too many verification attempts. Please wait before trying again.' },
      { status: 429 }
    );
  }

  // DEMO_MODE: simulate successful verification
  if (process.env.DEMO_MODE === 'true') {
    return NextResponse.json({
      success: true,
      reviewId: id,
      message: 'Lease document uploaded. Your Verified Tenant badge will appear after admin review (24–48 hours).',
    });
  }

  // Auth required
  const { createServerClient } = await import('@/lib/supabase/server');
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  try {
    // Verify the review belongs to this user
    const { data: review } = await supabase
      .from('reviews')
      .select('id, user_id, is_verified')
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (!review) {
      return NextResponse.json({ error: 'Review not found or not owned by you' }, { status: 404 });
    }

    if (review.is_verified) {
      return NextResponse.json({ error: 'Review is already verified' }, { status: 409 });
    }

    // Parse the uploaded file
    const formData = await request.formData();
    const file = formData.get('leaseDoc');
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: 'No lease document provided' }, { status: 400 });
    }

    // Validate file type and size
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Invalid file type. Upload a PDF or image.' }, { status: 400 });
    }
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File too large. Max 10MB.' }, { status: 400 });
    }

    // Upload to verification-docs bucket (private)
    const storagePath = `${user.id}/${id}/${Date.now()}-${file.name}`;
    const arrayBuffer = await file.arrayBuffer();
    const { error: uploadError } = await supabase.storage
      .from('verification-docs')
      .upload(storagePath, arrayBuffer, { contentType: file.type, upsert: false });

    if (uploadError) {
      console.error('Storage upload error:', uploadError);
      return NextResponse.json({ error: 'Failed to upload document' }, { status: 500 });
    }

    // Mark review as pending verification (admin will set is_verified=true)
    await supabase
      .from('reviews')
      .update({ verification_doc_path: storagePath })
      .eq('id', id);

    return NextResponse.json({
      success: true,
      reviewId: id,
      message: 'Lease document uploaded. Your Verified Tenant badge will appear after admin review (24–48 hours).',
    });
  } catch (err) {
    console.error('Verification error:', err);
    return NextResponse.json({ error: 'Failed to process verification' }, { status: 500 });
  }
}
