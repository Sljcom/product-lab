import { z } from "zod";

export const scoringFormatSchema = z.enum([
  "points_up",
  "points_down",
  "rounds",
  "categories",
]);

export const createRoomSchema = z.object({
  name: z
    .string()
    .min(1, "Game name is required")
    .max(50, "Game name must be 50 characters or less")
    .trim(),
  scoring_format: scoringFormatSchema,
  categories: z.array(z.string().min(1).max(30).trim()).default([]),
  point_increment: z.number().int().min(1).max(100).default(1),
  host_name: z
    .string()
    .min(1, "Your name is required")
    .max(20, "Name must be 20 characters or less")
    .trim(),
  host_color: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Invalid color"),
});

export type CreateRoomInput = z.infer<typeof createRoomSchema>;
