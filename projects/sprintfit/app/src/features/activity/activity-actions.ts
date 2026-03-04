"use server";

import { createClient } from "@/lib/supabase/server";
import { logActivitySchema } from "@/lib/validations";
import { REACTION_EMOJIS } from "@/lib/constants";
import { revalidatePath } from "next/cache";

const VALID_EMOJIS = new Set(REACTION_EMOJIS.map((r) => r.emoji));

export async function logActivity(input: {
  challenge_id: string;
  value: number;
  note?: string;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const parsed = logActivitySchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  // Check if user is a participant
  const { data: participant } = await supabase
    .from("challenge_participants")
    .select("id")
    .eq("challenge_id", parsed.data.challenge_id)
    .eq("user_id", user.id)
    .single();

  if (!participant) return { error: "Not a participant" };

  // Upsert activity log (one per day per challenge)
  const { data: log, error } = await supabase
    .from("activity_logs")
    .upsert(
      {
        challenge_id: parsed.data.challenge_id,
        user_id: user.id,
        value: parsed.data.value,
        note: parsed.data.note ?? null,
        logged_date: new Date().toISOString().split("T")[0],
      },
      { onConflict: "challenge_id,user_id,logged_date" },
    )
    .select()
    .single();

  if (error) return { error: error.message };

  // Update participant total
  const { data: allLogs } = await supabase
    .from("activity_logs")
    .select("value")
    .eq("challenge_id", parsed.data.challenge_id)
    .eq("user_id", user.id);

  const total = (allLogs ?? []).reduce((sum, l) => sum + Number(l.value), 0);
  await supabase
    .from("challenge_participants")
    .update({ total_value: total })
    .eq("challenge_id", parsed.data.challenge_id)
    .eq("user_id", user.id);

  // Award XP
  try {
    await supabase.rpc("increment_xp", {
      p_user_id: user.id,
      p_amount: 50,
    });
  } catch {
    // Graceful fallback if RPC not yet deployed
  }

  revalidatePath(`/challenges/${parsed.data.challenge_id}`);
  revalidatePath("/dashboard");

  return { data: log };
}

export async function deleteActivity(activityId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { data: log } = await supabase
    .from("activity_logs")
    .select("challenge_id")
    .eq("id", activityId)
    .eq("user_id", user.id)
    .single();

  if (!log) return { error: "Activity not found" };

  await supabase.from("activity_logs").delete().eq("id", activityId);

  revalidatePath(`/challenges/${log.challenge_id}`);
  return { success: true };
}

export async function addReaction(activityLogId: string, emoji: string) {
  if (!VALID_EMOJIS.has(emoji)) return { error: "Invalid emoji" };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("reactions").upsert(
    {
      activity_log_id: activityLogId,
      user_id: user.id,
      emoji,
    },
    { onConflict: "activity_log_id,user_id,emoji" },
  );

  if (error) return { error: error.message };
  return { success: true };
}

export async function removeReaction(activityLogId: string, emoji: string) {
  if (!VALID_EMOJIS.has(emoji)) return { error: "Invalid emoji" };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  await supabase
    .from("reactions")
    .delete()
    .eq("activity_log_id", activityLogId)
    .eq("user_id", user.id)
    .eq("emoji", emoji);

  return { success: true };
}
