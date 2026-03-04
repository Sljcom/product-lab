import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { LineItem } from "@/types/invoice";
import type { Metadata } from "next";

interface Props { params: Promise<{ token: string }> }

export const metadata: Metadata = { title: "Invoice" };

export default async function PublicInvoicePage({ params }: Props) {
  const { token } = await params;
  const supabase = await createClient();

  const { data: invoice } = await supabase
    .from("invoices")
    .select("*, clients(name), sitters(business_name, full_name)")
    .eq("share_token", token)
    .single();

  if (!invoice) notFound();

  const client = invoice.clients as { name: string } | null;
  const sitter = invoice.sitters as { business_name: string | null; full_name: string } | null;
  const sitterName = sitter?.business_name || sitter?.full_name || "Pet Sitter";
  const lineItems = invoice.line_items as LineItem[];

  return (
    <div className="min-h-screen bg-warm-100 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-card p-8 mb-4">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="font-bold text-2xl text-warm-900 mb-0.5">Invoice</h1>
              <p className="text-sm text-warm-600">{sitterName}</p>
            </div>
            <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
              invoice.status === "paid" ? "bg-green-100 text-green-700" : "bg-amber-light text-orange-700"
            }`}>
              {invoice.status === "paid" ? "Paid" : "Due"}
            </span>
          </div>

          <div className="mb-4 pb-4 border-b border-warm-100">
            <p className="text-sm text-warm-600">Bill to</p>
            <p className="font-semibold text-warm-900">{client?.name ?? "—"}</p>
          </div>

          <div className="space-y-2 mb-4">
            {lineItems.map((item, i) => (
              <div key={i} className="flex justify-between text-sm py-2 border-b border-warm-50">
                <div>
                  <p className="font-medium text-warm-900">{item.service}</p>
                  <p className="text-xs text-warm-600">{item.date}</p>
                </div>
                <p className="font-bold currency text-warm-900">${item.price.toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-3 border-t-2 border-warm-900 mb-6">
            <span className="font-bold text-warm-900 text-lg">Total</span>
            <span className="text-2xl font-bold currency text-warm-900">${invoice.total.toFixed(2)}</span>
          </div>

          {invoice.status !== "paid" && (
            <div className="space-y-3">
              <p className="text-sm text-warm-600 text-center">Pay securely with your card</p>
              <p className="text-xs text-warm-400 text-center">
                Online payment via Stripe requires the sitter to set up Stripe Connect.
                Contact {sitterName} to arrange payment.
              </p>
            </div>
          )}

          {invoice.status === "paid" && (
            <div className="text-center py-4">
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="#27AE60" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="font-bold text-warm-900">Invoice paid — thank you!</p>
            </div>
          )}
        </div>
        <p className="text-center text-xs text-warm-400">Invoice from {sitterName} via PetSitter Pro</p>
      </div>
    </div>
  );
}
