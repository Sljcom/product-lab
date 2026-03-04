"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createRsvpSchema, type CreateRsvpInput } from "@/validators/rsvps";

export async function createRsvp(input: CreateRsvpInput) {
  const result = createRsvpSchema.safeParse(input);
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const data = result.data;

  // Check if guest already RSVPed to this event
  const { data: existing } = await supabase
    .from("rsvps")
    .select("id")
    .eq("event_id", data.event_id)
    .eq("guest_name", data.guest_name)
    .maybeSingle();

  if (existing) {
    // Update existing RSVP
    const { error } = await supabase
      .from("rsvps")
      .update({
        status: data.status,
        guest_email: data.guest_email || null,
        plus_one: data.plus_one,
        plus_one_name: data.plus_one_name || null,
        dietary_prefs: data.dietary_prefs,
        dietary_other: data.dietary_other || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id);

    if (error) {
      return { error: { _form: ["Failed to update RSVP"] } };
    }
  } else {
    // Create new RSVP
    const { error } = await supabase.from("rsvps").insert({
      event_id: data.event_id,
      guest_name: data.guest_name,
      guest_email: data.guest_email || null,
      status: data.status,
      plus_one: data.plus_one,
      plus_one_name: data.plus_one_name || null,
      dietary_prefs: data.dietary_prefs,
      dietary_other: data.dietary_other || null,
    });

    if (error) {
      return { error: { _form: ["Failed to create RSVP"] } };
    }
  }

  // Get event slug for revalidation
  const { data: event } = await supabase
    .from("events")
    .select("slug")
    .eq("id", data.event_id)
    .single();

  if (event) {
    revalidatePath(`/e/${event.slug}`);
  }

  return { success: true };
}
