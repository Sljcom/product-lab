export interface Profile {
  id: string;
  business_name: string;
  business_email: string | null;
  business_phone: string | null;
  business_address: Address | null;
  logo_url: string | null;
  default_currency: string;
  default_tax_rate: number;
  default_payment_terms: string | null;
  default_notes: string | null;
  plan: "free" | "pro" | "lifetime";
  invoice_count_this_month: number;
  invoice_month: string | null;
  created_at: string;
  updated_at: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface Client {
  id: string;
  user_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: Address | null;
  notes: string | null;
  archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface Invoice {
  id: string;
  user_id: string;
  client_id: string;
  invoice_number: string;
  status: InvoiceStatus;
  issue_date: string;
  due_date: string;
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  total: number;
  currency: string;
  notes: string | null;
  payment_terms: string | null;
  template: string;
  public_token: string;
  paid_at: string | null;
  sent_at: string | null;
  viewed_at: string | null;
  created_at: string;
  updated_at: string;
}

export type InvoiceStatus = "draft" | "sent" | "viewed" | "paid" | "overdue" | "void";

export interface LineItem {
  id: string;
  invoice_id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
  sort_order: number;
  created_at: string;
}

export interface InvoiceWithItems extends Invoice {
  line_items: LineItem[];
  client: Client;
}
