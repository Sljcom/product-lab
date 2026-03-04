import { z } from "zod";

export const createEventSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long").trim(),
  description: z.string().max(5000, "Description too long").optional(),
  location: z.string().max(500).optional(),
  starts_at: z.string().min(1, "Start date is required"),
  ends_at: z.string().optional(),
});

export const rsvpSchema = z.object({
  event_id: z.string().uuid("Invalid event"),
  status: z.enum(["going", "maybe", "not_going"]),
  guest_name: z.string().min(1).max(100).trim().optional(),
  guest_email: z.string().email().optional(),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type RsvpInput = z.infer<typeof rsvpSchema>;
