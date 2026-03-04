import { useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useRoomStore } from "@/stores/useRoomStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { generateRoomCode, getSessionId, getNextColor } from "@/lib/utils";
import { MAX_PLAYERS_FREE } from "@/lib/constants";
import type { Room } from "@/types/room";
import type { Player } from "@/types/player";
import type { CreateRoomInput } from "@/schemas/roomSchema";

export function useRoom() {
  const { setRoom, setLoading, setError, setConnected, reset: resetRoom } = useRoomStore();
  const { setPlayers, setCurrentPlayer, reset: resetPlayers } = usePlayerStore();

  const createRoom = useCallback(
    async (input: CreateRoomInput) => {
      setLoading(true);
      setError(null);

      const sessionId = getSessionId();
      const code = generateRoomCode(input.name);
      const expiresAt = new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString();

      const { data: roomData, error: roomError } = await supabase
        .from("rooms")
        .insert({
          code,
          name: input.name,
          scoring_format: input.scoring_format,
          categories: input.categories,
          point_increment: input.point_increment,
          host_session_id: sessionId,
          status: "lobby",
          current_turn: 0,
          expires_at: expiresAt,
        })
        .select()
        .single();

      if (roomError || !roomData) {
        setError(roomError?.message ?? "Failed to create room");
        setLoading(false);
        return null;
      }

      const room = roomData as unknown as Room;
      setRoom(room);

      const { data: playerData, error: playerError } = await supabase
        .from("players")
        .insert({
          room_id: room.id,
          session_id: sessionId,
          display_name: input.host_name,
          color: input.host_color,
          position: 0,
          is_connected: true,
        })
        .select()
        .single();

      if (playerError || !playerData) {
        setError(playerError?.message ?? "Failed to add host as player");
        setLoading(false);
        return null;
      }

      const player = playerData as unknown as Player;
      setCurrentPlayer(player);
      setPlayers([player]);
      setConnected(true);
      setLoading(false);

      return room;
    },
    [setRoom, setLoading, setError, setConnected, setPlayers, setCurrentPlayer]
  );

  const joinRoom = useCallback(
    async (roomCode: string, displayName: string, color: string) => {
      setLoading(true);
      setError(null);

      const { data: roomData, error: roomError } = await supabase
        .from("rooms")
        .select()
        .eq("code", roomCode.toUpperCase())
        .in("status", ["lobby", "active"])
        .single();

      if (roomError || !roomData) {
        setError("Room not found or has expired");
        setLoading(false);
        return null;
      }

      const room = roomData as unknown as Room;

      const { data: existingPlayers } = await supabase
        .from("players")
        .select()
        .eq("room_id", room.id);

      const players = (existingPlayers ?? []) as unknown as Player[];

      if (players.length >= MAX_PLAYERS_FREE) {
        setError(`Room is full (${MAX_PLAYERS_FREE}/${MAX_PLAYERS_FREE} players)`);
        setLoading(false);
        return null;
      }

      const sessionId = getSessionId();
      const existingPlayer = players.find((p) => p.session_id === sessionId);

      if (existingPlayer) {
        await supabase
          .from("players")
          .update({ is_connected: true })
          .eq("id", existingPlayer.id);

        setRoom(room);
        setCurrentPlayer({ ...existingPlayer, is_connected: true });
        setPlayers(players);
        setConnected(true);
        setLoading(false);
        return room;
      }

      const usedColors = players.map((p) => p.color);
      const playerColor = usedColors.includes(color) ? getNextColor(usedColors) : color;

      const { data: playerData, error: playerError } = await supabase
        .from("players")
        .insert({
          room_id: room.id,
          session_id: sessionId,
          display_name: displayName,
          color: playerColor,
          position: players.length,
          is_connected: true,
        })
        .select()
        .single();

      if (playerError || !playerData) {
        setError(playerError?.message ?? "Failed to join room");
        setLoading(false);
        return null;
      }

      const newPlayer = playerData as unknown as Player;
      setRoom(room);
      setCurrentPlayer(newPlayer);
      setPlayers([...players, newPlayer]);
      setConnected(true);
      setLoading(false);

      return room;
    },
    [setRoom, setLoading, setError, setConnected, setPlayers, setCurrentPlayer]
  );

  const fetchRoom = useCallback(
    async (roomCode: string) => {
      setLoading(true);

      const { data: roomData, error: roomError } = await supabase
        .from("rooms")
        .select()
        .eq("code", roomCode.toUpperCase())
        .single();

      if (roomError || !roomData) {
        setError("Room not found");
        setLoading(false);
        return null;
      }

      const room = roomData as unknown as Room;
      setRoom(room);

      const { data: playersData } = await supabase
        .from("players")
        .select()
        .eq("room_id", room.id)
        .order("position");

      const players = (playersData ?? []) as unknown as Player[];
      setPlayers(players);

      const sessionId = getSessionId();
      const me = players.find((p) => p.session_id === sessionId);
      if (me) {
        setCurrentPlayer(me);
        setConnected(true);
      }

      setLoading(false);
      return room;
    },
    [setRoom, setLoading, setError, setPlayers, setCurrentPlayer, setConnected]
  );

  const startGame = useCallback(async () => {
    const room = useRoomStore.getState().room;
    if (!room) return;

    const { error } = await supabase
      .from("rooms")
      .update({ status: "active" })
      .eq("id", room.id);

    if (!error) {
      setRoom({ ...room, status: "active" });
    }
  }, [setRoom]);

  const endGame = useCallback(async () => {
    const room = useRoomStore.getState().room;
    if (!room) return;

    const { error } = await supabase
      .from("rooms")
      .update({ status: "completed" })
      .eq("id", room.id);

    if (!error) {
      setRoom({ ...room, status: "completed" });
    }
  }, [setRoom]);

  const leaveRoom = useCallback(() => {
    resetRoom();
    resetPlayers();
  }, [resetRoom, resetPlayers]);

  return { createRoom, joinRoom, fetchRoom, startGame, endGame, leaveRoom };
}
