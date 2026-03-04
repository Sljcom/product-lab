import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { bookingRequestSchema } from "@/lib/validators";
import { z } from "zod";

const bodySchema = bookingRequestSchema.extend({ sitter_id: z.string().uuid() });

export async function POST(request: NextRequest) {
  const body = await request.json() as unknown;
  const result = bodySchema.safeParse(body);
  if (!result.success) return NextResponse.json({ error: result.error.issues[0]?.message }, { status: 400 });

  const supabase = await createClient();
  const { error } = await supabase.from("booking_requests").insert(result.data);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}
