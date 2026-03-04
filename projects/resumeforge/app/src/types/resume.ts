export type ResumeInputMethod = "upload" | "paste";
export type FileFormat = "pdf" | "docx";

export interface ResumeUploadResult {
  rawText: string;
  fileName?: string;
  fileFormat?: FileFormat;
}

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  thumbnailUrl: string;
}

export const RESUME_TEMPLATES: ResumeTemplate[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Clean, traditional layout. Works for any industry.",
    thumbnailUrl: "/templates/classic.png",
  },
  {
    id: "modern",
    name: "Modern",
    description: "Contemporary design with subtle color accents.",
    thumbnailUrl: "/templates/modern.png",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Simple and elegant. Maximum readability.",
    thumbnailUrl: "/templates/minimal.png",
  },
];

export const ACCEPTED_FILE_TYPES: Record<string, string[]> = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
};

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const MAX_RESUME_LENGTH = 50000; // characters for pasted text
export const MAX_JD_LENGTH = 20000; // characters for job description
