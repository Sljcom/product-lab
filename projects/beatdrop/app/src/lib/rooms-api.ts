import { supabase, isSupabaseConfigured } from "./supabase";
import type { JamRoom } from "@/types/room";

interface DbRoom {
  id: string;
  host_user_id: string;
  name: string;
  kit_id: string;
  bpm: number;
  is_private: boolean;
  room_code: string;
  status: "waiting" | "active" | "closed";
  created_at: string;
  player_count: number;
}

function mapDbRoom(row: DbRoom): JamRoom {
  return {
    id: row.id,
    name: row.name,
    hostUserId: row.host_user_id,
    kitId: row.kit_id,
    bpm: row.bpm,
    isPrivate: row.is_private,
    roomCode: row.room_code,
    status: row.status,
    createdAt: row.created_at,
    playerCount: row.player_count,
  };
}

/** Create a new jam room */
export async function createRoom(opts: {
  name: string;
  kitId: string;
  bpm: number;
  isPrivate: boolean;
}): Promise<{ room: JamRoom | null; error: string | null }> {
  if (!supabase) return { room: null, error: "Supabase not configured" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { room: null, error: "Not authenticated" };

  const { data, error } = await supabase
    .from("rooms")
    .insert({
      host_user_id: user.id,
      name: opts.name,
      kit_id: opts.kitId,
      bpm: opts.bpm,
      is_private: opts.isPrivate,
      status: "waiting",
    })
    .select()
    .single();

  if (error) return { room: null, error: error.message };
  return { room: mapDbRoom(data as unknown as DbRoom), error: null };
}

/** Get public active rooms */
export async function getPublicRooms(): Promise<{ rooms: JamRoom[]; error: string | null }> {
  if (!supabase) return { rooms: [], error: "Supabase not configured" };

  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("is_private", false)
    .in("status", ["waiting", "active"])
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) return { rooms: [], error: error.message };
  return { rooms: (data as unknown as DbRoom[]).map(mapDbRoom), error: null };
}

/** Get a room by code */
export async function getRoomByCode(code: string): Promise<{ room: JamRoom | null; error: string | null }> {
  if (!supabase) return { room: null, error: "Supabase not configured" };

  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("room_code", code.toUpperCase())
    .in("status", ["waiting", "active"])
    .single();

  if (error) return { room: null, error: "Room not found" };
  return { room: mapDbRoom(data as unknown as DbRoom), error: null };
}

/** Get a room by ID */
export async function getRoom(roomId: string): Promise<{ room: JamRoom | null; error: string | null }> {
  if (!supabase) return { room: null, error: "Supabase not configured" };

  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("id", roomId)
    .single();

  if (error) return { room: null, error: error.message };
  return { room: mapDbRoom(data as unknown as DbRoom), error: null };
}

/** Join a room (add to room_members) */
export async function joinRoom(
  roomId: string,
  trackIndex: number,
): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("room_members")
    .insert({
      room_id: roomId,
      user_id: user.id,
      track_index: trackIndex,
    });

  if (error) return { error: error.message };
  return { error: null };
}

/** Leave a room (remove from room_members) */
export async function leaveRoom(roomId: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("room_members")
    .delete()
    .eq("room_id", roomId)
    .eq("user_id", user.id);

  if (error) return { error: error.message };
  return { error: null };
}

/** Close a room (host only) */
export async function closeRoom(roomId: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };

  const { error } = await supabase
    .from("rooms")
    .update({ status: "closed" as const })
    .eq("id", roomId);

  if (error) return { error: error.message };
  return { error: null };
}

/** Update room BPM */
export async function updateRoomBpm(roomId: string, bpm: number): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { error } = await supabase
    .from("rooms")
    .update({ bpm })
    .eq("id", roomId);
  if (error) return { error: error.message };
  return { error: null };
}

/** Update room kit */
export async function updateRoomKit(roomId: string, kitId: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { error } = await supabase
    .from("rooms")
    .update({ kit_id: kitId })
    .eq("id", roomId);
  if (error) return { error: error.message };
  return { error: null };
}

/** Check if Supabase is available */
export { isSupabaseConfigured };
