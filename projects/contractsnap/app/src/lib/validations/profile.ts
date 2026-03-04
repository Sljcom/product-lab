import { z } from "zod";

export const addressSchema = z.object({
  street: z.string().max(200),
  city: z.string().max(100),
  state: z.string().max(100),
  zip: z.string().max(20),
  country: z.string().max(100),
});

export const profileSchema = z.object({
  business_name: z.string().min(1, "Business name is required").max(200),
  full_name: z.string().min(1, "Your name is required").max(200),
  email: z.string().email("Invalid email").max(255).optional().or(z.literal("")),
  phone: z.string().max(30).optional().or(z.literal("")),
  address: addressSchema.optional(),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
