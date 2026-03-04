import { create } from "zustand";
import type { RealtimeChannel } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import type { JamRoom, RoomPlayer, RoomEvent } from "@/types/room";
import type { Pattern } from "@/types/beat";
import { createEmptyPattern } from "@/lib/utils";
import { MAX_TRACKS, MAX_STEPS, GRID_UPDATE_THROTTLE_MS } from "@/lib/constants";

interface RoomStore {
  // Room state
  room: JamRoom | null;
  players: RoomPlayer[];
  pattern: Pattern;
  myTrackIndex: number | null;
  isConnected: boolean;

  // Channel ref (internal)
  _channel: RealtimeChannel | null;
  _throttleTimer: ReturnType<typeof setTimeout> | null;

  // Actions
  setRoom: (room: JamRoom | null) => void;
  connectToRoom: (room: JamRoom, userId: string, displayName: string, avatarUrl: string) => void;
  disconnect: () => void;
  toggleCell: (trackIndex: number, step: number) => void;
  broadcastBpm: (bpm: number) => void;
  broadcastKit: (kitId: string) => void;
  sendChat: (userId: string, message: string) => void;
}

export const useRoomStore = create<RoomStore>((set, get) => ({
  room: null,
  players: [],
  pattern: createEmptyPattern(MAX_TRACKS, MAX_STEPS),
  myTrackIndex: null,
  isConnected: false,
  _channel: null,
  _throttleTimer: null,

  setRoom: (room) => set({ room }),

  connectToRoom: (room, userId, displayName, avatarUrl) => {
    if (!supabase) return;

    const channelName = `room:${room.id}`;
    const channel = supabase.channel(channelName, {
      config: { broadcast: { self: true } },
    });

    // Find an available track index
    const state = get();
    const takenTracks = state.players.map((p) => p.trackIndex);
    let myTrack = 0;
    for (let i = 0; i < MAX_TRACKS; i++) {
      if (!takenTracks.includes(i)) {
        myTrack = i;
        break;
      }
    }

    const myPlayer: RoomPlayer = {
      id: `${userId}-${Date.now()}`,
      userId,
      displayName,
      avatarUrl,
      trackIndex: myTrack,
      isHost: room.hostUserId === userId,
    };

    // Listen for broadcast events
    channel
      .on("broadcast", { event: "room-event" }, (payload) => {
        const event = payload.payload as RoomEvent;
        const currentState = get();

        switch (event.type) {
          case "grid:update": {
            const newPattern = currentState.pattern.map((row, i) =>
              i === event.trackIndex
                ? row.map((cell, j) => (j === event.step ? event.active : cell))
                : row,
            );
            set({ pattern: newPattern });
            break;
          }
          case "player:join":
            set({
              players: [
                ...currentState.players.filter((p) => p.userId !== event.player.userId),
                event.player,
              ],
            });
            break;
          case "player:leave":
            set({
              players: currentState.players.filter((p) => p.userId !== event.userId),
            });
            break;
          case "room:bpm":
            if (currentState.room) {
              set({ room: { ...currentState.room, bpm: event.bpm } });
            }
            break;
          case "room:kit":
            if (currentState.room) {
              set({ room: { ...currentState.room, kitId: event.kitId } });
            }
            break;
          case "room:close":
            get().disconnect();
            break;
        }
      })
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          set({ isConnected: true });
          // Announce join
          channel.send({
            type: "broadcast",
            event: "room-event",
            payload: { type: "player:join", player: myPlayer } satisfies RoomEvent,
          });
        }
      });

    set({
      room,
      _channel: channel,
      myTrackIndex: myTrack,
      players: [myPlayer],
      pattern: createEmptyPattern(MAX_TRACKS, MAX_STEPS),
    });
  },

  disconnect: () => {
    const state = get();
    if (state._channel && supabase) {
      // Announce leave before disconnecting
      const myPlayer = state.players.find((p) => p.trackIndex === state.myTrackIndex);
      if (myPlayer) {
        state._channel.send({
          type: "broadcast",
          event: "room-event",
          payload: { type: "player:leave", userId: myPlayer.userId } satisfies RoomEvent,
        });
      }
      supabase.removeChannel(state._channel);
    }
    if (state._throttleTimer) {
      clearTimeout(state._throttleTimer);
    }
    set({
      room: null,
      players: [],
      pattern: createEmptyPattern(MAX_TRACKS, MAX_STEPS),
      myTrackIndex: null,
      isConnected: false,
      _channel: null,
      _throttleTimer: null,
    });
  },

  toggleCell: (trackIndex, step) => {
    const state = get();
    // Only allow toggling your own track
    if (trackIndex !== state.myTrackIndex) return;
    if (!state._channel) return;

    const newValue = !state.pattern[trackIndex]![step];
    const newPattern = state.pattern.map((row, i) =>
      i === trackIndex
        ? row.map((cell, j) => (j === step ? newValue : cell))
        : row,
    );
    set({ pattern: newPattern });

    // Broadcast with throttling
    if (state._throttleTimer) {
      clearTimeout(state._throttleTimer);
    }

    const timer = setTimeout(() => {
      const current = get();
      current._channel?.send({
        type: "broadcast",
        event: "room-event",
        payload: {
          type: "grid:update",
          trackIndex,
          step,
          active: newValue,
        } satisfies RoomEvent,
      });
    }, GRID_UPDATE_THROTTLE_MS);

    set({ _throttleTimer: timer });
  },

  broadcastBpm: (bpm) => {
    const state = get();
    state._channel?.send({
      type: "broadcast",
      event: "room-event",
      payload: { type: "room:bpm", bpm } satisfies RoomEvent,
    });
  },

  broadcastKit: (kitId) => {
    const state = get();
    state._channel?.send({
      type: "broadcast",
      event: "room-event",
      payload: { type: "room:kit", kitId } satisfies RoomEvent,
    });
  },

  sendChat: (userId, message) => {
    const state = get();
    state._channel?.send({
      type: "broadcast",
      event: "room-event",
      payload: {
        type: "chat:message",
        userId,
        message,
        timestamp: new Date().toISOString(),
      } satisfies RoomEvent,
    });
  },
}));
