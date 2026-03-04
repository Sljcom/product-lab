import { supabase } from "./supabase";
import type { Beat, Pattern } from "@/types/beat";

interface DbBeat {
  id: string;
  user_id: string;
  name: string;
  bpm: number;
  kit_id: string;
  pattern: Pattern;
  is_published: boolean;
  remixed_from: string | null;
  play_count: number;
  vote_count: number;
  created_at: string;
  updated_at: string;
  profiles?: { display_name: string; avatar_seed: string } | null;
}

function mapDbBeat(row: DbBeat): Beat {
  return {
    id: row.id,
    name: row.name,
    bpm: row.bpm,
    kitId: row.kit_id,
    pattern: row.pattern,
    userId: row.user_id,
    isPublished: row.is_published,
    playCount: row.play_count,
    voteCount: row.vote_count,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/** Save a beat to the cloud */
export async function saveBeat(beat: {
  id?: string;
  name: string;
  bpm: number;
  kitId: string;
  pattern: Pattern;
}): Promise<{ beat: Beat | null; error: string | null }> {
  if (!supabase) return { beat: null, error: "Supabase not configured" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { beat: null, error: "Not authenticated" };

  if (beat.id) {
    // Update existing
    const { data, error } = await supabase
      .from("beats")
      .update({
        name: beat.name,
        bpm: beat.bpm,
        kit_id: beat.kitId,
        pattern: beat.pattern as unknown as Record<string, unknown>,
      })
      .eq("id", beat.id)
      .eq("user_id", user.id)
      .select()
      .single();
    if (error) return { beat: null, error: error.message };
    return { beat: mapDbBeat(data as unknown as DbBeat), error: null };
  } else {
    // Create new
    const { data, error } = await supabase
      .from("beats")
      .insert({
        user_id: user.id,
        name: beat.name,
        bpm: beat.bpm,
        kit_id: beat.kitId,
        pattern: beat.pattern as unknown as Record<string, unknown>,
      })
      .select()
      .single();
    if (error) return { beat: null, error: error.message };
    return { beat: mapDbBeat(data as unknown as DbBeat), error: null };
  }
}

/** Get user's own beats */
export async function getMyBeats(): Promise<{ beats: Beat[]; error: string | null }> {
  if (!supabase) return { beats: [], error: "Supabase not configured" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { beats: [], error: "Not authenticated" };

  const { data, error } = await supabase
    .from("beats")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  if (error) return { beats: [], error: error.message };
  return { beats: (data as unknown as DbBeat[]).map(mapDbBeat), error: null };
}

/** Publish a beat to the community feed */
export async function publishBeat(beatId: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { error } = await supabase
    .from("beats")
    .update({ is_published: true })
    .eq("id", beatId);
  if (error) return { error: error.message };
  return { error: null };
}

/** Get community feed beats */
export async function getFeedBeats(
  sort: "trending" | "newest" | "popular" = "trending",
  limit = 20,
  offset = 0,
): Promise<{ beats: Beat[]; error: string | null }> {
  if (!supabase) return { beats: [], error: "Supabase not configured" };

  let query = supabase
    .from("beats")
    .select("*, profiles(display_name, avatar_seed)")
    .eq("is_published", true)
    .range(offset, offset + limit - 1);

  switch (sort) {
    case "newest":
      query = query.order("created_at", { ascending: false });
      break;
    case "popular":
      query = query.order("vote_count", { ascending: false });
      break;
    case "trending":
    default:
      // Trending = recent + popular (order by vote_count, filter to last 7 days)
      query = query
        .gte("created_at", new Date(Date.now() - 7 * 86400000).toISOString())
        .order("vote_count", { ascending: false });
      break;
  }

  const { data, error } = await query;
  if (error) return { beats: [], error: error.message };
  return { beats: (data as unknown as DbBeat[]).map(mapDbBeat), error: null };
}

/** Vote on a beat (+1 or -1) */
export async function voteBeat(
  beatId: string,
  value: 1 | -1,
): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Check existing vote
  const { data: existing } = await supabase
    .from("beat_votes")
    .select("id, value")
    .eq("beat_id", beatId)
    .eq("user_id", user.id)
    .single();

  if (existing) {
    if (existing.value === value) {
      // Toggle off — remove vote
      await supabase.from("beat_votes").delete().eq("id", existing.id);
    } else {
      // Change vote direction
      await supabase.from("beat_votes").delete().eq("id", existing.id);
      await supabase.from("beat_votes").insert({
        user_id: user.id,
        beat_id: beatId,
        value,
      });
    }
  } else {
    // New vote
    const { error } = await supabase.from("beat_votes").insert({
      user_id: user.id,
      beat_id: beatId,
      value,
    });
    if (error) return { error: error.message };
  }

  return { error: null };
}

/** Delete a beat */
export async function deleteBeat(beatId: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { error } = await supabase.from("beats").delete().eq("id", beatId);
  if (error) return { error: error.message };
  return { error: null };
}

/** Remix a beat (create a copy referencing the original) */
export async function remixBeat(beatId: string): Promise<{ beat: Beat | null; error: string | null }> {
  if (!supabase) return { beat: null, error: "Supabase not configured" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { beat: null, error: "Not authenticated" };

  // Fetch original
  const { data: original, error: fetchErr } = await supabase
    .from("beats")
    .select("*")
    .eq("id", beatId)
    .single();
  if (fetchErr || !original) return { beat: null, error: "Beat not found" };

  const orig = original as unknown as DbBeat;
  const { data, error } = await supabase
    .from("beats")
    .insert({
      user_id: user.id,
      name: `${orig.name} (remix)`,
      bpm: orig.bpm,
      kit_id: orig.kit_id,
      pattern: orig.pattern as unknown as Record<string, unknown>,
      remixed_from: beatId,
    })
    .select()
    .single();

  if (error) return { beat: null, error: error.message };
  return { beat: mapDbBeat(data as unknown as DbBeat), error: null };
}

/** Increment play count */
export async function incrementPlayCount(beatId: string): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.rpc("increment_play_count", { beat_id_param: beatId });
  if (error) {
    // Fallback: the RPC function may not exist yet — silently ignore
  }
}
