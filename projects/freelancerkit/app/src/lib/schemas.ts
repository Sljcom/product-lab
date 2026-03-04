import { z } from "zod";

export const clientSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email address").max(255),
  company: z.string().max(100).optional().or(z.literal("")),
  phone: z.string().max(30).optional().or(z.literal("")),
  notes: z.string().max(1000).optional().or(z.literal("")),
});

export const invoiceItemSchema = z.object({
  description: z.string().min(1, "Description is required").max(500),
  quantity: z.number().min(0.01, "Quantity must be positive"),
  rate: z.number().min(0, "Rate must be non-negative"),
});

export const invoiceSchema = z.object({
  client_id: z.string().uuid("Select a client"),
  document_id: z.string().uuid().optional().or(z.literal("")),
  due_date: z.string().min(1, "Due date is required"),
  tax_rate: z.number().min(0).max(100),
  discount: z.number().min(0),
  notes: z.string().max(1000).optional().or(z.literal("")),
  items: z.array(invoiceItemSchema).min(1, "Add at least one line item"),
});

export const documentSchema = z.object({
  client_id: z.string().uuid("Select a client"),
  type: z.enum(["proposal", "contract"]),
  title: z.string().min(1, "Title is required").max(200),
  content: z.object({
    scope: z.string().optional(),
    deliverables: z.array(z.string()).optional(),
    timeline: z.string().optional(),
    pricing: z
      .array(
        z.object({
          description: z.string(),
          quantity: z.number(),
          rate: z.number(),
        }),
      )
      .optional(),
    terms: z.string().optional(),
  }),
  template_used: z.string().optional(),
});

export const projectSchema = z.object({
  client_id: z.string().uuid("Select a client"),
  document_id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().min(1, "Title is required").max(200),
  description: z.string().max(2000).optional().or(z.literal("")),
  start_date: z.string().optional().or(z.literal("")),
  deadline: z.string().optional().or(z.literal("")),
});

export const taskSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  description: z.string().max(2000).optional().or(z.literal("")),
  column_name: z.string().min(1),
  priority: z.enum(["low", "medium", "high"]),
  due_date: z.string().optional().or(z.literal("")),
});

export const profileSchema = z.object({
  business_name: z.string().max(100).optional().or(z.literal("")),
  default_currency: z.string().min(3).max(3),
  default_payment_terms: z.number().int().min(1).max(365),
  invoice_prefix: z.string().min(1).max(10),
  invoice_next_number: z.number().int().min(1),
  reminder_enabled: z.boolean(),
  reminder_days: z.array(z.number().int().min(1).max(90)),
});

export const paymentSchema = z.object({
  amount: z.number().min(0.01, "Amount must be positive"),
  date: z.string().min(1, "Date is required"),
  method: z.string().max(100).optional().or(z.literal("")),
  notes: z.string().max(500).optional().or(z.literal("")),
});
