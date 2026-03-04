export type DocumentType = "proposal" | "contract";

export type DocumentStatus =
  | "draft"
  | "sent"
  | "viewed"
  | "accepted"
  | "rejected"
  | "signed";

export interface DocumentContent {
  scope?: string;
  deliverables?: string[];
  timeline?: string;
  pricing?: DocumentPricingItem[];
  terms?: string;
  signature?: {
    name: string;
    date: string;
    ip?: string;
  };
}

export interface DocumentPricingItem {
  description: string;
  quantity: number;
  rate: number;
}

export interface FreelancerDocument {
  id: string;
  user_id: string;
  client_id: string;
  type: DocumentType;
  title: string;
  content: DocumentContent;
  status: DocumentStatus;
  template_used: string | null;
  sent_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface DocumentFormData {
  client_id: string;
  type: DocumentType;
  title: string;
  content: DocumentContent;
  template_used?: string;
}

export interface Signature {
  id: string;
  document_id: string;
  signer_name: string;
  signed_at: string;
  ip_address: string | null;
}

export const DOCUMENT_TEMPLATES = [
  "web-development",
  "design",
  "photography",
  "consulting",
  "writing",
  "blank",
] as const;

export type DocumentTemplate = (typeof DOCUMENT_TEMPLATES)[number];
