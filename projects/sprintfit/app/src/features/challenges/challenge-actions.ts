"use server";

import { createClient } from "@/lib/supabase/server";
import { createChallengeSchema } from "@/lib/validations";
import { generateSlug } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export async function createChallenge(input: {
  title: string;
  description?: string;
  activity_type: string;
  custom_activity_name?: string;
  unit: string;
  daily_goal?: number;
  start_date: string;
  end_date: string;
  is_public: boolean;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const parsed = createChallengeSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const slug = generateSlug(parsed.data.title);

  const { data: challenge, error } = await supabase
    .from("challenges")
    .insert({
      creator_id: user.id,
      title: parsed.data.title,
      description: parsed.data.description ?? null,
      activity_type: parsed.data.activity_type,
      custom_activity_name: parsed.data.custom_activity_name ?? null,
      unit: parsed.data.unit,
      daily_goal: parsed.data.daily_goal ?? null,
      start_date: parsed.data.start_date,
      end_date: parsed.data.end_date,
      is_public: parsed.data.is_public,
      slug,
      status: new Date(parsed.data.start_date) > new Date() ? "upcoming" : "active",
    })
    .select()
    .single();

  if (error) return { error: error.message };

  // Auto-join creator as participant
  await supabase.from("challenge_participants").insert({
    challenge_id: challenge.id,
    user_id: user.id,
  });

  revalidatePath("/dashboard");
  revalidatePath("/challenges");

  return { data: challenge };
}

export async function joinChallenge(challengeId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("challenge_participants").insert({
    challenge_id: challengeId,
    user_id: user.id,
  });

  if (error) {
    if (error.code === "23505") return { error: "Already joined" };
    return { error: error.message };
  }

  revalidatePath(`/challenges/${challengeId}`);
  revalidatePath("/dashboard");

  return { success: true };
}

export async function leaveChallenge(challengeId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("challenge_participants")
    .delete()
    .eq("challenge_id", challengeId)
    .eq("user_id", user.id);

  if (error) return { error: error.message };

  revalidatePath(`/challenges/${challengeId}`);
  revalidatePath("/dashboard");

  return { success: true };
}
