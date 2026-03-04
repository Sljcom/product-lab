import { z } from "zod";
import { MAX_JD_LENGTH, MAX_RESUME_LENGTH } from "@/types/resume";

export const tailorRequestSchema = z.object({
  resumeText: z
    .string()
    .min(50, "Resume text is too short")
    .max(MAX_RESUME_LENGTH, "Resume text is too long"),
  jobDescription: z
    .string()
    .min(50, "Job description is too short")
    .max(MAX_JD_LENGTH, "Job description is too long"),
  sessionToken: z.string().optional(),
});

export const scoreRequestSchema = z.object({
  resumeText: z
    .string()
    .min(50, "Resume text is too short")
    .max(MAX_RESUME_LENGTH, "Resume text is too long"),
  jobDescription: z
    .string()
    .min(50, "Job description is too short")
    .max(MAX_JD_LENGTH, "Job description is too long"),
});

export const downloadRequestSchema = z.object({
  tailoredText: z.string().min(1, "Tailored text is required"),
  template: z.enum(["classic", "modern", "minimal"]),
  format: z.enum(["pdf", "docx"]),
  contactInfo: z
    .object({
      name: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
    })
    .optional(),
});

export type TailorRequestInput = z.infer<typeof tailorRequestSchema>;
export type ScoreRequestInput = z.infer<typeof scoreRequestSchema>;
export type DownloadRequestInput = z.infer<typeof downloadRequestSchema>;
