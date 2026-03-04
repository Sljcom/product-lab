import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { checkRateLimit } from '@/lib/rate-limit';
import type { ReviewSubmitResponse } from '@/types/api';

const ReviewDataSchema = z.object({
  propertyId: z.string().uuid().optional(),
  addressLine1: z.string().min(5).max(200),
  city: z.string().min(2).max(100),
  state: z.string().min(2).max(50),
  zip: z.string().min(3).max(20),
  tenancyStart: z.string().regex(/^\d{4}-\d{2}$/),
  tenancyEnd: z.string().regex(/^\d{4}-\d{2}$/).nullable().optional(),
  isCurrent: z.boolean(),
  overallRating: z.number().int().min(1).max(5),
  maintenanceRating: z.number().int().min(1).max(5),
  communicationRating: z.number().int().min(1).max(5),
  depositRating: z.number().int().min(1).max(5),
  conditionRating: z.number().int().min(1).max(5),
  reviewText: z.string().min(50).max(5000),
});

export async function POST(request: NextRequest) {
  // Rate limiting: 3 review submissions per 10 minutes per IP
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
  const rateCheck = checkRateLimit(`review:${ip}`, 3, 10 * 60 * 1000);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: 'Too many submissions. Please wait before submitting again.' },
      { status: 429 }
    );
  }

  // DEMO_MODE: simulate success
  if (process.env.DEMO_MODE === 'true') {
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay
    return NextResponse.json<ReviewSubmitResponse>({
      reviewId: `demo-review-${Date.now()}`,
      status: 'pending',
      message: 'Review submitted successfully. It will be reviewed within 48 hours.',
    });
  }

  // Auth check
  const { createServerClient } = await import('@/lib/supabase/server');
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  // Parse multipart form data
  let reviewData: z.infer<typeof ReviewDataSchema>;
  try {
    const formData = await request.formData();
    const dataStr = formData.get('data');
    if (typeof dataStr !== 'string') {
      return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
    }
    const parsed = ReviewDataSchema.parse(JSON.parse(dataStr));
    reviewData = parsed;
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: err.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  try {
    // Find or create property
    let propertyId = reviewData.propertyId;
    if (!propertyId) {
      // Create new property entry
      const { data: property, error: propError } = await supabase
        .from('properties')
        .insert({
          address_line1: reviewData.addressLine1,
          city: reviewData.city,
          state: reviewData.state,
          zip: reviewData.zip,
          country: 'US',
        })
        .select('id')
        .single();

      if (propError || !property) {
        throw new Error('Failed to create property');
      }
      propertyId = property.id as string;
    }

    // Insert review
    const { data: review, error: reviewError } = await supabase
      .from('reviews')
      .insert({
        property_id: propertyId,
        user_id: user.id,
        overall_rating: reviewData.overallRating,
        maintenance_rating: reviewData.maintenanceRating,
        communication_rating: reviewData.communicationRating,
        deposit_rating: reviewData.depositRating,
        condition_rating: reviewData.conditionRating,
        review_text: reviewData.reviewText,
        tenancy_start: reviewData.tenancyStart + '-01',
        tenancy_end: reviewData.tenancyEnd ? reviewData.tenancyEnd + '-01' : null,
        is_current: reviewData.isCurrent,
        moderation_status: 'pending',
      })
      .select('id')
      .single();

    if (reviewError || !review) {
      throw new Error('Failed to save review');
    }

    return NextResponse.json<ReviewSubmitResponse>({
      reviewId: review.id as string,
      status: 'pending',
      message: 'Review submitted successfully. It will be reviewed within 48 hours.',
    });
  } catch (err) {
    console.error('Review submission error:', err);
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 });
  }
}
