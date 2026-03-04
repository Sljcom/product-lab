import { z } from "zod";

export const addFeedSchema = z.object({
  url: z.string().url("Please enter a valid URL").max(2048),
  folder: z.string().max(100).optional(),
});

export const updateFeedSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  folder: z.string().max(100).nullable().optional(),
});

export const importOpmlSchema = z.object({
  content: z
    .string()
    .min(1, "OPML file is empty")
    .max(5_000_000, "File too large (max 5MB)"),
});

export type AddFeedInput = z.infer<typeof addFeedSchema>;
export type UpdateFeedInput = z.infer<typeof updateFeedSchema>;
export type ImportOpmlInput = z.infer<typeof importOpmlSchema>;
