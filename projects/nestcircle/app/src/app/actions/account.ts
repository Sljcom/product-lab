"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

interface ActionResult {
  error?: string;
}

export async function updateProfile(formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const displayName = (formData.get("display_name") as string)?.trim();
  const bio = (formData.get("bio") as string)?.trim() || null;

  if (!displayName || displayName.length < 2) {
    return { error: "Display name must be at least 2 characters" };
  }

  const { error } = await supabase
    .from("profiles")
    .update({ display_name: displayName, bio, updated_at: new Date().toISOString() })
    .eq("id", user.id);

  if (error) return { error: "Could not update profile." };

  revalidatePath("/settings");
  return {};
}

export async function deleteAccount(): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Delete profile (cascade should handle related data)
  const { error } = await supabase
    .from("profiles")
    .delete()
    .eq("id", user.id);

  if (error) return { error: "Could not delete account." };

  await supabase.auth.signOut();
  return {};
}

export async function exportUserData(): Promise<{ error?: string; data?: string }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { data: memberships } = await supabase
    .from("members")
    .select("*, circles(name, slug)")
    .eq("user_id", user.id);

  const { data: posts } = await supabase
    .from("posts")
    .select("id, title, body, created_at")
    .eq("author_id", user.id);

  const { data: comments } = await supabase
    .from("comments")
    .select("id, body, created_at, post_id")
    .eq("author_id", user.id);

  const exportData = {
    exported_at: new Date().toISOString(),
    profile,
    memberships,
    posts,
    comments,
  };

  return { data: JSON.stringify(exportData, null, 2) };
}

export async function updateNotificationPreferences(
  circleId: string,
  prefs: { email_posts: boolean; email_events: boolean; email_reminders: boolean }
): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("notification_preferences")
    .upsert(
      {
        user_id: user.id,
        circle_id: circleId,
        email_posts: prefs.email_posts,
        email_events: prefs.email_events,
        email_reminders: prefs.email_reminders,
      },
      { onConflict: "user_id,circle_id" }
    );

  if (error) return { error: "Could not update notification preferences." };
  return {};
}
