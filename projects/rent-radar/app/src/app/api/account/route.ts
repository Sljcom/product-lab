import { NextRequest, NextResponse } from 'next/server';

export async function DELETE(_request: NextRequest) {
  if (process.env.DEMO_MODE === 'true') {
    return NextResponse.json({ message: 'Account deleted (demo mode — no real deletion)' });
  }

  const { createServiceClient } = await import('@/lib/supabase/server');
  const { createServerClient } = await import('@/lib/supabase/server');

  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const serviceClient = await createServiceClient();

  // Anonymize reviews (don't delete — preserve data integrity, just remove user association)
  await serviceClient
    .from('reviews')
    .update({ review_text: '[Review deleted by user]' })
    .eq('user_id', user.id);

  // Delete photos from storage
  const { data: photos } = await serviceClient
    .from('review_photos')
    .select('storage_path')
    .in(
      'review_id',
      (await serviceClient.from('reviews').select('id').eq('user_id', user.id)).data?.map((r: { id: string }) => r.id) ?? []
    );

  if (photos && photos.length > 0) {
    await serviceClient.storage
      .from('review-photos')
      .remove(photos.map((p: { storage_path: string }) => p.storage_path));
  }

  // Delete the auth user (cascades to all user data via FK)
  const { error } = await serviceClient.auth.admin.deleteUser(user.id);
  if (error) {
    return NextResponse.json({ error: 'Failed to delete account' }, { status: 500 });
  }

  return NextResponse.json({ message: 'Account deleted successfully' });
}
