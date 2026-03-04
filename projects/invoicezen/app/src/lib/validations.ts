import { z } from "zod";

export const addressSchema = z.object({
  street: z.string().max(200).default(""),
  city: z.string().max(100).default(""),
  state: z.string().max(100).default(""),
  zip: z.string().max(20).default(""),
  country: z.string().max(100).default(""),
});

export const profileSchema = z.object({
  business_name: z.string().min(1, "Business name is required").max(200),
  business_email: z.string().email("Invalid email").max(255).optional().or(z.literal("")),
  business_phone: z.string().max(50).optional().or(z.literal("")),
  business_address: addressSchema.optional(),
  default_currency: z.string().default("USD"),
  default_tax_rate: z.coerce.number().min(0).max(100).default(0),
  default_payment_terms: z.string().max(500).optional().or(z.literal("")),
  default_notes: z.string().max(2000).optional().or(z.literal("")),
});

export const clientSchema = z.object({
  name: z.string().min(1, "Client name is required").max(200),
  email: z.string().email("Invalid email").max(255).optional().or(z.literal("")),
  phone: z.string().max(50).optional().or(z.literal("")),
  address: addressSchema.optional(),
  notes: z.string().max(2000).optional().or(z.literal("")),
});

export const lineItemSchema = z.object({
  description: z.string().min(1, "Description is required").max(500),
  quantity: z.coerce.number().min(0.01, "Quantity must be positive").max(999999),
  rate: z.coerce.number().min(0, "Rate must be non-negative").max(9999999.99),
});

export const invoiceSchema = z.object({
  client_id: z.string().uuid("Please select a client"),
  invoice_number: z.string().min(1).max(50),
  issue_date: z.string().min(1, "Issue date is required"),
  due_date: z.string().min(1, "Due date is required"),
  tax_rate: z.coerce.number().min(0).max(100).default(0),
  notes: z.string().max(2000).optional().or(z.literal("")),
  payment_terms: z.string().max(500).optional().or(z.literal("")),
  template: z.string().default("classic"),
  line_items: z.array(lineItemSchema).min(1, "At least one line item is required"),
});

export const signupSchema = z.object({
  email: z.string().email("Please enter a valid email").max(255),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email").max(255),
  password: z.string().min(1, "Password is required").max(128),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
export type ClientFormData = z.infer<typeof clientSchema>;
export type InvoiceFormData = z.infer<typeof invoiceSchema>;
export type LineItemFormData = z.infer<typeof lineItemSchema>;
export type SignupFormData = z.infer<typeof signupSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
