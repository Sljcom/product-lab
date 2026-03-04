"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { useUIStore } from "@/stores/ui";
import type { InvoiceWithClient, LineItem } from "@/types/invoice";
import { ArrowLeft, Send, ExternalLink } from "lucide-react";

interface Props { params: Promise<{ id: string }> }

export default function InvoiceDetailPage({ params }: Props) {
  const { id } = use(params);
  const addToast = useUIStore((s) => s.addToast);
  const [invoice, setInvoice] = useState<InvoiceWithClient | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("invoices")
      .select("*, clients(id, name, email)")
      .eq("id", id)
      .single()
      .then(({ data }) => {
        setInvoice(data as InvoiceWithClient);
        setLoading(false);
      });
  }, [id]);

  const handleSend = async () => {
    if (!invoice) return;
    setSending(true);
    const supabase = createClient();
    await supabase.from("invoices").update({ status: "sent", sent_at: new Date().toISOString() }).eq("id", id);
    setInvoice((prev) => prev ? { ...prev, status: "sent" } : null);
    addToast("Invoice sent! (email delivery requires Resend setup)", "success");
    setSending(false);
  };

  const handleMarkPaid = async () => {
    const supabase = createClient();
    await supabase.from("invoices").update({ status: "paid", paid_at: new Date().toISOString() }).eq("id", id);
    setInvoice((prev) => prev ? { ...prev, status: "paid" } : null);
    addToast("Invoice marked as paid!", "success");
  };

  if (loading) return <div className="text-sm text-warm-600">Loading...</div>;
  if (!invoice) return <div className="text-sm text-danger">Invoice not found.</div>;

  const lineItems = invoice.line_items as LineItem[];
  const statusVariant: Record<string, "default" | "teal" | "warning" | "success" | "danger"> = {
    draft: "default",
    sent: "warning",
    paid: "success",
    cancelled: "danger",
  };

  const publicUrl = typeof window !== "undefined"
    ? `${window.location.origin}/invoice/${invoice.share_token}`
    : `/invoice/${invoice.share_token}`;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/invoices" className="text-warm-400 hover:text-warm-900 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="section-title flex-1">Invoice</h1>
        <Badge variant={statusVariant[invoice.status] ?? "default"}>{invoice.status}</Badge>
      </div>

      {/* Invoice preview */}
      <Card padding="lg">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="font-bold text-warm-900 text-lg">{invoice.client?.name}</p>
            <p className="text-sm text-warm-600">
              {new Date(invoice.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>
            {invoice.due_date && (
              <p className="text-sm text-warm-600">Due: {new Date(invoice.due_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
            )}
          </div>
        </div>

        {/* Line items */}
        <div className="space-y-2 mb-4">
          {lineItems.map((item, i) => (
            <div key={i} className="flex items-center justify-between text-sm py-2 border-b border-warm-100 last:border-0">
              <div>
                <p className="font-medium text-warm-900">{item.service}</p>
                <p className="text-xs text-warm-600">{item.date}</p>
              </div>
              <p className="font-bold currency text-warm-900">${item.price.toFixed(2)}</p>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="flex justify-between items-center pt-3 border-t-2 border-warm-900">
          <span className="font-bold text-warm-900 text-lg">Total</span>
          <span className="text-2xl font-bold currency text-warm-900">${invoice.total.toFixed(2)}</span>
        </div>
      </Card>

      {/* Actions */}
      <Card>
        <h2 className="font-bold text-warm-900 mb-4">Actions</h2>
        <div className="space-y-3">
          {invoice.status === "draft" && (
            <Button fullWidth onClick={handleSend} loading={sending}>
              <Send size={14} /> Send to client
            </Button>
          )}
          {invoice.status === "sent" && (
            <Button fullWidth variant="outline" onClick={handleMarkPaid}>
              Mark as paid (cash/check)
            </Button>
          )}
          <a
            href={publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-teal hover:underline"
          >
            <ExternalLink size={14} /> View public invoice page
          </a>
          <div>
            <p className="text-xs text-warm-400 mb-1">Share link:</p>
            <input
              readOnly
              value={publicUrl}
              className="w-full text-xs text-warm-600 border border-warm-200 rounded-lg px-2 py-1.5 bg-warm-50"
              onClick={(e) => (e.target as HTMLInputElement).select()}
            />
          </div>
        </div>
      </Card>
    </div>
  );
}
