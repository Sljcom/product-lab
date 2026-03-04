"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createEventSchema, rsvpSchema } from "@/schemas/event";

interface ActionResult {
  error?: string;
  id?: string;
}

export async function createEvent(circleSlug: string, formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { data: circle } = await supabase
    .from("circles")
    .select("id")
    .eq("slug", circleSlug)
    .single();

  if (!circle) return { error: "Circle not found" };

  const raw = {
    title: formData.get("title") as string,
    description: (formData.get("description") as string) || undefined,
    location: (formData.get("location") as string) || undefined,
    starts_at: formData.get("starts_at") as string,
    ends_at: (formData.get("ends_at") as string) || undefined,
  };

  const result = createEventSchema.safeParse(raw);
  if (!result.success) {
    return { error: result.error.issues[0]?.message ?? "Invalid input" };
  }

  const { data: event, error } = await supabase
    .from("events")
    .insert({
      circle_id: circle.id,
      created_by: user.id,
      title: result.data.title,
      description: result.data.description ?? null,
      location: result.data.location ?? null,
      starts_at: result.data.starts_at,
      ends_at: result.data.ends_at ?? null,
    })
    .select("id")
    .single();

  if (error) return { error: "Could not create event." };

  revalidatePath(`/c/${circleSlug}/events`);
  return { id: event.id };
}

export async function deleteEvent(eventId: string, circleSlug: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Verify user is the creator or an admin/owner
  const { data: event } = await supabase.from("events").select("created_by, circle_id").eq("id", eventId).single();
  if (!event) return { error: "Event not found" };

  if (event.created_by !== user.id) {
    const { data: member } = await supabase
      .from("members")
      .select("role")
      .eq("circle_id", event.circle_id)
      .eq("user_id", user.id)
      .single();

    if (!member || (member.role !== "owner" && member.role !== "admin")) {
      return { error: "Not authorized" };
    }
  }

  const { error } = await supabase
    .from("events")
    .delete()
    .eq("id", eventId);

  if (error) return { error: "Could not delete event." };

  revalidatePath(`/c/${circleSlug}/events`);
  return {};
}

export async function submitRsvp(circleSlug: string, formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const raw = {
    event_id: formData.get("event_id") as string,
    status: formData.get("status") as string,
    guest_name: (formData.get("guest_name") as string) || undefined,
    guest_email: (formData.get("guest_email") as string) || undefined,
  };

  const result = rsvpSchema.safeParse(raw);
  if (!result.success) {
    return { error: result.error.issues[0]?.message ?? "Invalid input" };
  }

  if (user) {
    const { error } = await supabase
      .from("rsvps")
      .upsert(
        {
          event_id: result.data.event_id,
          user_id: user.id,
          status: result.data.status,
          guest_name: null,
          guest_email: null,
        },
        { onConflict: "event_id,user_id" }
      );

    if (error) return { error: "Could not save RSVP." };
  } else {
    if (!result.data.guest_name) {
      return { error: "Name is required for guest RSVP" };
    }

    const { error } = await supabase
      .from("rsvps")
      .insert({
        event_id: result.data.event_id,
        user_id: null,
        status: result.data.status,
        guest_name: result.data.guest_name,
        guest_email: result.data.guest_email ?? null,
      });

    if (error) return { error: "Could not save RSVP." };
  }

  revalidatePath(`/c/${circleSlug}/events`);
  return {};
}
