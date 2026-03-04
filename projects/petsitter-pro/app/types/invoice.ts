import type { Database } from "./database";

export type Invoice = Database["public"]["Tables"]["invoices"]["Row"];
export type InvoiceInsert = Database["public"]["Tables"]["invoices"]["Insert"];

export interface LineItem {
  date: string;
  service: string;
  price: number;
}

export type InvoiceWithClient = Omit<Invoice, "line_items"> & {
  client: { id: string; name: string; email: string | null };
  clients?: { id: string; name: string; email: string | null } | null;
  sitters?: { business_name: string | null; full_name: string } | null;
  line_items: LineItem[];
};
