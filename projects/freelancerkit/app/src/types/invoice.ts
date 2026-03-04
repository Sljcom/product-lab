export type InvoiceStatus =
  | "draft"
  | "sent"
  | "viewed"
  | "overdue"
  | "partial"
  | "paid";

export interface Invoice {
  id: string;
  user_id: string;
  client_id: string;
  document_id: string | null;
  number: string;
  status: InvoiceStatus;
  issue_date: string;
  due_date: string;
  tax_rate: number;
  discount: number;
  notes: string | null;
  sent_at: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
  items?: InvoiceItem[];
  payments?: Payment[];
}

export interface InvoiceItem {
  id: string;
  invoice_id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
  position: number;
}

export interface InvoiceItemFormData {
  description: string;
  quantity: number;
  rate: number;
}

export interface Payment {
  id: string;
  invoice_id: string;
  amount: number;
  date: string;
  method: string | null;
  notes: string | null;
  created_at: string;
}

export interface PaymentFormData {
  amount: number;
  date: string;
  method?: string;
  notes?: string;
}

export interface InvoiceFormData {
  client_id: string;
  document_id?: string;
  due_date: string;
  tax_rate: number;
  discount: number;
  notes?: string;
  items: InvoiceItemFormData[];
}
