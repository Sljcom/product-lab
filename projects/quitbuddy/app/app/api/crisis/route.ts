import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { z } from 'zod';

const crisisSchema = z.object({
  group_id: z.string().uuid(),
});

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body: unknown = await request.json();
  const parsed = crisisSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  }

  const { group_id } = parsed.data;

  // Verify membership
  const { data: membership } = await supabase
    .from('group_members')
    .select('group_id')
    .eq('group_id', group_id)
    .eq('user_id', user.id)
    .single();

  if (!membership) {
    return NextResponse.json({ error: 'Not a member of this group' }, { status: 403 });
  }

  // Insert crisis check-in
  const { error } = await supabase.from('check_ins').insert({
    group_id,
    user_id: user.id,
    content: 'I need support right now.',
    mood: 'struggling',
    is_crisis: true,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    resources: {
      samhsa: { name: 'SAMHSA National Helpline', phone: '1-800-662-4357' },
      crisis_text_line: { name: 'Crisis Text Line', instructions: 'Text HOME to 741741' },
    },
  });
}
