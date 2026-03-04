import { z } from "zod";
import { MAX_FILE_SIZE, MAX_RESUME_LENGTH } from "@/types/resume";

export const resumeTextSchema = z.object({
  text: z
    .string()
    .min(50, "Resume text must be at least 50 characters")
    .max(MAX_RESUME_LENGTH, `Resume text cannot exceed ${MAX_RESUME_LENGTH} characters`),
});

export const resumeFileSchema = z.object({
  fileName: z.string().min(1),
  fileSize: z
    .number()
    .max(MAX_FILE_SIZE, "File size cannot exceed 5MB"),
  fileType: z.enum([
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ]),
});

export type ResumeTextInput = z.infer<typeof resumeTextSchema>;
export type ResumeFileInput = z.infer<typeof resumeFileSchema>;
