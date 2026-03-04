import { z } from "zod";
import { addressSchema } from "./profile";

export const clientSchema = z.object({
  name: z.string().min(1, "Client name is required").max(200),
  email: z.string().email("Invalid email").max(255).optional().or(z.literal("")),
  company: z.string().max(200).optional().or(z.literal("")),
  phone: z.string().max(30).optional().or(z.literal("")),
  address: addressSchema.optional(),
  notes: z.string().max(1000).optional().or(z.literal("")),
});

export type ClientFormData = z.infer<typeof clientSchema>;
