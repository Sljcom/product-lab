import { z } from "zod";

export const createRsvpSchema = z.object({
  event_id: z.string().uuid(),
  guest_name: z.string().min(1, "Name is required").max(100).trim(),
  guest_email: z.string().email().max(255).optional().or(z.literal("")),
  status: z.enum(["going", "not_going", "maybe"]),
  plus_one: z.boolean().default(false),
  plus_one_name: z.string().max(100).trim().optional().or(z.literal("")),
  dietary_prefs: z.array(z.string()).default([]),
  dietary_other: z.string().max(500).trim().optional().or(z.literal("")),
});

export const updateRsvpSchema = createRsvpSchema.partial().extend({
  id: z.string().uuid(),
});

export type CreateRsvpInput = z.infer<typeof createRsvpSchema>;
export type UpdateRsvpInput = z.infer<typeof updateRsvpSchema>;
