import { NextResponse } from 'next/server';
import { createClient, createServiceClient } from '@/lib/supabase/server';

export async function DELETE() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const serviceClient = await createServiceClient();

  // Delete user data (RLS cascades)
  await serviceClient.from('habits').delete().eq('user_id', user.id);
  await serviceClient.from('check_ins').delete().eq('user_id', user.id);
  await serviceClient.from('group_members').delete().eq('user_id', user.id);
  await serviceClient.from('users').delete().eq('id', user.id);

  // Delete auth user
  await serviceClient.auth.admin.deleteUser(user.id);

  return NextResponse.json({ success: true });
}
