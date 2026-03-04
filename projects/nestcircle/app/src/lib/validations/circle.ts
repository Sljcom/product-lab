import { z } from "zod/v4";

export const createCircleSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long").trim(),
  description: z.string().max(500, "Description is too long").optional(),
  category: z.enum(["book-club", "running", "craft", "study", "neighborhood", "general"]),
});

export const updateCircleSchema = z.object({
  name: z.string().min(1).max(100).trim().optional(),
  description: z.string().max(500).optional(),
  category: z.enum(["book-club", "running", "craft", "study", "neighborhood", "general"]).optional(),
});

export type CreateCircleInput = z.infer<typeof createCircleSchema>;
export type UpdateCircleInput = z.infer<typeof updateCircleSchema>;
