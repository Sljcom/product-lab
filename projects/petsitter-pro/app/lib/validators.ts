import { z } from "zod";

export const clientSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().max(20).optional().or(z.literal("")),
  address: z.string().max(200).optional().or(z.literal("")),
  emergency_contact: z.string().max(200).optional().or(z.literal("")),
  billing_notes: z.string().max(1000).optional().or(z.literal("")),
  key_access_notes: z.string().max(1000).optional().or(z.literal("")),
});
export type ClientFormData = z.infer<typeof clientSchema>;

export const petSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  species: z.string().min(1, "Species is required").max(50),
  breed: z.string().max(100).optional().or(z.literal("")),
  birth_date: z.string().optional().or(z.literal("")),
  vet_name: z.string().max(100).optional().or(z.literal("")),
  vet_phone: z.string().max(20).optional().or(z.literal("")),
  vaccination_notes: z.string().max(1000).optional().or(z.literal("")),
  feeding_schedule: z.string().max(1000).optional().or(z.literal("")),
  behavior_notes: z.string().max(2000).optional().or(z.literal("")),
  special_notes: z.string().max(2000).optional().or(z.literal("")),
});
export type PetFormData = z.infer<typeof petSchema>;

export const bookingSchema = z.object({
  client_id: z.string().uuid("Invalid client"),
  pet_ids: z.array(z.string().uuid()).min(1, "Select at least one pet"),
  service_type: z.enum(["walk", "drop-in", "overnight", "daycare"]),
  start_time: z.string().min(1, "Start time is required"),
  end_time: z.string().min(1, "End time is required"),
  price: z.coerce.number().min(0, "Price must be positive"),
  recurring_rule: z.string().optional().or(z.literal("")),
});
export type BookingFormData = z.infer<typeof bookingSchema>;

export const visitReportSchema = z.object({
  booking_id: z.string().uuid(),
  note: z.string().max(2000).optional().or(z.literal("")),
  photo_urls: z.array(z.string().url()).max(5),
  checkin_lat: z.number().optional(),
  checkin_lon: z.number().optional(),
  checkout_lat: z.number().optional(),
  checkout_lon: z.number().optional(),
});
export type VisitReportFormData = z.infer<typeof visitReportSchema>;

export const invoiceGenerateSchema = z.object({
  client_id: z.string().uuid("Invalid client"),
  booking_ids: z.array(z.string().uuid()).min(1, "Select at least one booking"),
  due_date: z.string().optional().or(z.literal("")),
});
export type InvoiceGenerateFormData = z.infer<typeof invoiceGenerateSchema>;

export const accountSchema = z.object({
  full_name: z.string().min(1, "Name is required").max(100),
  business_name: z.string().max(100).optional().or(z.literal("")),
  phone: z.string().max(20).optional().or(z.literal("")),
  booking_slug: z.string().max(50).regex(/^[a-z0-9-]*$/, "Lowercase letters, numbers, and hyphens only").optional().or(z.literal("")),
});
export type AccountFormData = z.infer<typeof accountSchema>;

export const bookingRequestSchema = z.object({
  client_name: z.string().min(1, "Name is required").max(100),
  client_email: z.string().email("Invalid email"),
  client_phone: z.string().max(20).optional().or(z.literal("")),
  pet_name: z.string().max(100).optional().or(z.literal("")),
  service_type: z.string().max(50).optional().or(z.literal("")),
  preferred_dates: z.string().max(500).optional().or(z.literal("")),
  notes: z.string().max(2000).optional().or(z.literal("")),
});
export type BookingRequestFormData = z.infer<typeof bookingRequestSchema>;
