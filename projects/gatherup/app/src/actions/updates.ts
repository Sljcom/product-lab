"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const sendUpdateSchema = z.object({
  event_id: z.string().uuid(),
  message: z.string().min(1, "Message is required").max(2000).trim(),
});

export async function sendEventUpdate(input: {
  event_id: string;
  message: string;
}) {
  const result = sendUpdateSchema.safeParse(input);
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: { _form: ["Unauthorized"] } };
  }

  // Verify user is the host
  const { data: event } = await supabase
    .from("events")
    .select("id, host_id, slug")
    .eq("id", result.data.event_id)
    .single();

  if (!event || event.host_id !== user.id) {
    return { error: { _form: ["Unauthorized"] } };
  }

  const { error } = await supabase.from("event_updates").insert({
    event_id: result.data.event_id,
    message: result.data.message,
  });

  if (error) {
    return { error: { _form: ["Failed to send update"] } };
  }

  revalidatePath(`/e/${event.slug}`);
  revalidatePath(`/dashboard/events/${event.id}`);
  return { success: true };
}
