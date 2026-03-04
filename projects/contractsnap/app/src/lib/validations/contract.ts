import { z } from "zod";

export const contractBaseSchema = z.object({
  client_id: z.string().uuid("Select a client"),
  template: z.enum(["nda", "service", "sow", "consulting", "general"]),
  title: z.string().min(1, "Title is required").max(200),
  expiry_days: z.number().int().min(1).max(365).optional(),
});

// NDA-specific content
export const ndaContentSchema = z.object({
  nda_type: z.enum(["mutual", "one-way"]),
  disclosing_party: z.string().optional(),
  purpose: z.string().min(1, "Purpose is required"),
  confidential_info: z.string().min(1, "Describe the confidential information"),
  duration_months: z.number().int().min(1).max(120),
  jurisdiction: z.string().min(1, "Jurisdiction is required"),
});

// Service agreement content
export const serviceContentSchema = z.object({
  project_name: z.string().min(1, "Project name is required"),
  description: z.string().min(1, "Project description is required"),
  deliverables: z.string().min(1, "Deliverables are required"),
  start_date: z.string().min(1, "Start date is required"),
  end_date: z.string().min(1, "End date is required"),
  total_amount: z.number().min(0, "Amount must be positive"),
  payment_schedule: z.string().min(1, "Payment schedule is required"),
  late_penalty: z.string().optional(),
  cancellation_notice_days: z.number().int().min(1).max(90).optional(),
});

// SOW content
export const sowContentSchema = z.object({
  project_name: z.string().min(1, "Project name is required"),
  objective: z.string().min(1, "Objective is required"),
  scope: z.string().min(1, "Scope is required"),
  deliverables: z.string().min(1, "Deliverables are required"),
  milestones: z.string().min(1, "Milestones are required"),
  timeline: z.string().min(1, "Timeline is required"),
  total_amount: z.number().min(0),
  payment_schedule: z.string().min(1),
  assumptions: z.string().optional(),
  exclusions: z.string().optional(),
});

// Consulting content
export const consultingContentSchema = z.object({
  engagement_type: z.enum(["retainer", "project"]),
  scope: z.string().min(1, "Scope is required"),
  deliverables: z.string().min(1),
  rate_type: z.enum(["hourly", "fixed", "monthly"]),
  rate_amount: z.number().min(0),
  estimated_hours: z.number().int().min(1).optional(),
  start_date: z.string().min(1),
  end_date: z.string().optional(),
  total_amount: z.number().min(0),
  payment_terms: z.string().min(1),
});

// General contract content
export const generalContentSchema = z.object({
  description: z.string().min(1, "Description is required"),
  deliverables: z.string().min(1),
  start_date: z.string().min(1),
  end_date: z.string().optional(),
  total_amount: z.number().min(0),
  payment_terms: z.string().min(1),
  additional_terms: z.string().optional(),
});

export type ContractBaseData = z.infer<typeof contractBaseSchema>;
export type NdaContent = z.infer<typeof ndaContentSchema>;
export type ServiceContent = z.infer<typeof serviceContentSchema>;
export type SowContent = z.infer<typeof sowContentSchema>;
export type ConsultingContent = z.infer<typeof consultingContentSchema>;
export type GeneralContent = z.infer<typeof generalContentSchema>;
