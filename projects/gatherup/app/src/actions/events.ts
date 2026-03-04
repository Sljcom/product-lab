"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { nanoid } from "nanoid";
import { createClient } from "@/lib/supabase/server";
import { createEventSchema, updateEventSchema, type CreateEventInput } from "@/validators/events";
import type { Event } from "@/types/database";

export async function createEvent(input: CreateEventInput) {
  const result = createEventSchema.safeParse(input);
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: { _form: ["You must be logged in to create an event"] } };
  }

  const slug = nanoid(10);
  const { potluck_items, ...eventData } = result.data;

  const { data, error: eventError } = await supabase
    .from("events")
    .insert({
      ...eventData,
      host_id: user.id,
      slug,
      status: "upcoming",
    })
    .select()
    .single();

  const event = data as Event | null;

  if (eventError || !event) {
    return { error: { _form: ["Failed to create event"] } };
  }

  if (potluck_items && potluck_items.length > 0) {
    const items = potluck_items.map((item_name) => ({
      event_id: event.id,
      item_name,
    }));
    await supabase.from("potluck_items").insert(items);
  }

  revalidatePath("/dashboard");
  redirect(`/dashboard/events/${event.id}`);
}

export async function updateEvent(input: { id: string } & Partial<CreateEventInput>) {
  const result = updateEventSchema.safeParse(input);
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

  const { id, potluck_items: _, ...eventUpdates } = result.data;

  const { error } = await supabase
    .from("events")
    .update({ ...eventUpdates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("host_id", user.id);

  if (error) {
    return { error: { _form: ["Failed to update event"] } };
  }

  revalidatePath(`/dashboard/events/${id}`);
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteEvent(eventId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized" };
  }

  await supabase.from("event_updates").delete().eq("event_id", eventId);
  await supabase.from("potluck_items").delete().eq("event_id", eventId);
  await supabase.from("rsvps").delete().eq("event_id", eventId);
  await supabase.from("events").delete().eq("id", eventId).eq("host_id", user.id);

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
