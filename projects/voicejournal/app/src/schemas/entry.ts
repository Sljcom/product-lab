import { z } from "zod";

export const createEntrySchema = z.object({
  transcription: z.string().min(1, "Transcription cannot be empty").max(50000),
  formatted_entry: z.string().min(1).max(50000),
  mood_primary: z.string().min(1),
  mood_secondary: z.array(z.string()),
  mood_intensity: z.number().min(0).max(1),
  tags: z.array(z.string().max(50)),
  duration_seconds: z.number().int().min(1).max(600),
});

export type CreateEntryInput = z.infer<typeof createEntrySchema>;

export const updateEntrySchema = z.object({
  formatted_entry: z.string().min(1).max(50000).optional(),
  tags: z.array(z.string().max(50)).optional(),
});

export type UpdateEntryInput = z.infer<typeof updateEntrySchema>;
