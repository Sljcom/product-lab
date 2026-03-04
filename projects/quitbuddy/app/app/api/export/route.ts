import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Fetch all check-ins for user
  const { data: checkIns, error } = await supabase
    .from('check_ins')
    .select('created_at, content, mood, is_crisis, group_id')
    .eq('user_id', user.id)
    .order('created_at', { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Build CSV
  const headers = ['date', 'mood', 'is_crisis', 'content'];
  const rows = (checkIns ?? []).map((ci) => [
    new Date(ci.created_at as string).toISOString().split('T')[0],
    ci.mood,
    ci.is_crisis ? 'yes' : 'no',
    `"${(ci.content as string).replace(/"/g, '""')}"`,
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="quitbuddy-checkins.csv"',
    },
  });
}
