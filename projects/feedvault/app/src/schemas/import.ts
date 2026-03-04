import { z } from "zod";

export const importPocketSchema = z.object({
  content: z
    .string()
    .min(1, "File is empty")
    .max(50_000_000, "File too large (max 50MB)"),
});

export const importOpmlSchema = z.object({
  content: z
    .string()
    .min(1, "OPML file is empty")
    .max(5_000_000, "File too large (max 5MB)"),
});

export type ImportPocketInput = z.infer<typeof importPocketSchema>;
export type ImportOpmlInput = z.infer<typeof importOpmlSchema>;
