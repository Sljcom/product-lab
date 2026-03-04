import { z } from "zod";

export const addPotluckItemSchema = z.object({
  event_id: z.string().uuid(),
  item_name: z.string().min(1, "Item name is required").max(200).trim(),
});

export const claimPotluckItemSchema = z.object({
  item_id: z.string().uuid(),
  guest_name: z.string().min(1).max(100).trim(),
});

export const unclaimPotluckItemSchema = z.object({
  item_id: z.string().uuid(),
});

export type AddPotluckItemInput = z.infer<typeof addPotluckItemSchema>;
export type ClaimPotluckItemInput = z.infer<typeof claimPotluckItemSchema>;
