// Contract statuses
export type ContractStatus = "draft" | "sent" | "viewed" | "signed" | "expired" | "void";
// Contract template types
export type TemplateType = "nda" | "service" | "sow" | "consulting" | "general";
// Plan tiers
export type PlanTier = "free" | "pro" | "lifetime";

// Address type
export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

// User profile (mirrors DB)
export interface Profile {
  id: string;
  business_name: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  address: Address | null;
  logo_url: string | null;
  plan: PlanTier;
  contract_count_this_month: number;
  contract_month: string | null;
  created_at: string;
  updated_at: string;
}

// Client
export interface Client {
  id: string;
  user_id: string;
  name: string;
  email: string | null;
  company: string | null;
  phone: string | null;
  address: Address | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

// Contract
export interface Contract {
  id: string;
  user_id: string;
  client_id: string;
  contract_number: string;
  template: TemplateType;
  title: string;
  status: ContractStatus;
  content: Record<string, unknown>;
  issue_date: string;
  expiry_date: string | null;
  total_amount: number | null;
  currency: string;
  public_token: string;
  provider_signature_url: string | null;
  provider_signed_at: string | null;
  provider_ip: string | null;
  client_signature_url: string | null;
  client_signed_at: string | null;
  client_ip: string | null;
  sent_at: string | null;
  viewed_at: string | null;
  signed_pdf_url: string | null;
  created_at: string;
  updated_at: string;
}

// Contract with joined client data
export interface ContractWithClient extends Contract {
  client: Client;
}

// Template metadata
export interface TemplateMetadata {
  type: TemplateType;
  name: string;
  description: string;
  icon: string; // lucide icon name
  fields: TemplateField[];
}

// Template field definition
export interface TemplateField {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "date" | "select" | "currency";
  placeholder?: string;
  required: boolean;
  section: string;
  options?: { label: string; value: string }[];
}

// Dashboard stats
export interface DashboardStats {
  total: number;
  draft: number;
  sent: number;
  signed: number;
  expired: number;
}
