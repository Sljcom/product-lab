"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function deleteAccount() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized" };
  }

  // Delete all user data in order (respect foreign keys)
  // 1. Delete event-related data for all user's events
  const { data: events } = await supabase
    .from("events")
    .select("id")
    .eq("host_id", user.id);

  if (events) {
    const eventIds = events.map((e) => (e as { id: string }).id);
    if (eventIds.length > 0) {
      await supabase.from("event_updates").delete().in("event_id", eventIds);
      await supabase.from("potluck_items").delete().in("event_id", eventIds);
      await supabase.from("rsvps").delete().in("event_id", eventIds);
      await supabase.from("events").delete().eq("host_id", user.id);
    }
  }

  // 2. Delete profile
  await supabase.from("profiles").delete().eq("id", user.id);

  // 3. Delete auth user (requires admin client)
  const admin = createAdminClient();
  await admin.auth.admin.deleteUser(user.id);

  redirect("/");
}

export async function exportData() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized" };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { data: events } = await supabase
    .from("events")
    .select("*")
    .eq("host_id", user.id);

  const eventIds = events?.map((e) => (e as { id: string }).id) ?? [];

  let rsvps: Record<string, unknown>[] = [];
  let potluckItems: Record<string, unknown>[] = [];
  let eventUpdates: Record<string, unknown>[] = [];

  if (eventIds.length > 0) {
    const { data: r } = await supabase
      .from("rsvps")
      .select("*")
      .in("event_id", eventIds);
    rsvps = (r as Record<string, unknown>[]) ?? [];

    const { data: p } = await supabase
      .from("potluck_items")
      .select("*")
      .in("event_id", eventIds);
    potluckItems = (p as Record<string, unknown>[]) ?? [];

    const { data: u } = await supabase
      .from("event_updates")
      .select("*")
      .in("event_id", eventIds);
    eventUpdates = (u as Record<string, unknown>[]) ?? [];
  }

  return {
    exportDate: new Date().toISOString(),
    profile,
    events,
    rsvps,
    potluckItems,
    eventUpdates,
  };
}
