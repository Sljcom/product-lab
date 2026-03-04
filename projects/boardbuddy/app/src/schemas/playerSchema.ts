import { z } from "zod";

export const joinRoomSchema = z.object({
  display_name: z
    .string()
    .min(1, "Name is required")
    .max(20, "Name must be 20 characters or less")
    .trim(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Invalid color"),
});

export type JoinRoomInput = z.infer<typeof joinRoomSchema>;

export const roomCodeSchema = z.object({
  code: z
    .string()
    .min(1, "Room code is required")
    .max(20, "Invalid room code")
    .trim()
    .toUpperCase(),
});

export type RoomCodeInput = z.infer<typeof roomCodeSchema>;
