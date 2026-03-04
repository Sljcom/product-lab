"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Select from "@/components/ui/Select";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { useUIStore } from "@/stores/ui";
import type { Client } from "@/types/client";
import type { Booking } from "@/types/booking";
import { SERVICE_LABELS, type ServiceType } from "@/types/booking";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface CompletedBooking extends Booking {
  client: { name: string };
}

export default function NewInvoicePage() {
  const router = useRouter();
  const addToast = useUIStore((s) => s.addToast);
  const [clients, setClients] = useState<Client[]>([]);
  const [completedBookings, setCompletedBookings] = useState<CompletedBooking[]>([]);
  const [selectedClient, setSelectedClient] = useState("");
  const [selectedBookings, setSelectedBookings] = useState<string[]>([]);
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.from("clients").select("*").order("name").then(({ data }) => setClients(data ?? []));
  }, []);

  useEffect(() => {
    if (!selectedClient) { setCompletedBookings([]); setSelectedBookings([]); return; }
    const supabase = createClient();
    supabase
      .from("bookings")
      .select("*")
      .eq("client_id", selectedClient)
      .eq("status", "completed")
      .order("start_time", { ascending: false })
      .then(({ data }) => setCompletedBookings((data ?? []) as CompletedBooking[]));
    setSelectedBookings([]);
  }, [selectedClient]);

  const toggleBooking = (bid: string) =>
    setSelectedBookings((prev) => prev.includes(bid) ? prev.filter((id) => id !== bid) : [...prev, bid]);

  const selectedTotal = completedBookings
    .filter((b) => selectedBookings.includes(b.id))
    .reduce((acc, b) => acc + b.price, 0);

  const handleCreate = async () => {
    if (!selectedClient || selectedBookings.length === 0) {
      addToast("Select a client and at least one booking.", "error");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/login"); return; }
    const bookingsForInvoice = completedBookings.filter((b) => selectedBookings.includes(b.id));
    const lineItems = bookingsForInvoice.map((b) => ({
      date: new Date(b.start_time).toLocaleDateString("en-US"),
      service: SERVICE_LABELS[b.service_type as ServiceType] ?? b.service_type,
      price: b.price,
    }));
    const { data, error } = await supabase.from("invoices").insert({
      sitter_id: user.id,
      client_id: selectedClient,
      booking_ids: selectedBookings,
      line_items: lineItems,
      total: selectedTotal,
      status: "draft",
      due_date: dueDate || null,
    }).select("id").single();
    if (error) {
      addToast(error.message, "error");
      setLoading(false);
    } else {
      addToast("Invoice created!", "success");
      router.push(`/invoices/${data.id}`);
    }
  };

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/invoices" className="text-warm-400 hover:text-warm-900 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="section-title">New Invoice</h1>
      </div>
      <Card padding="lg">
        <div className="space-y-5">
          <Select
            label="Client *"
            options={clients.map((c) => ({ value: c.id, label: c.name }))}
            placeholder="Select a client..."
            value={selectedClient}
            onChange={(e) => setSelectedClient(e.target.value)}
          />
          {completedBookings.length > 0 && (
            <div>
              <p className="text-sm font-medium text-warm-600 mb-2">Select completed bookings *</p>
              <div className="space-y-2">
                {completedBookings.map((booking) => (
                  <button
                    key={booking.id}
                    type="button"
                    onClick={() => toggleBooking(booking.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-sm transition-colors ${
                      selectedBookings.includes(booking.id)
                        ? "bg-teal-50 border-teal text-teal"
                        : "bg-white border-warm-200 text-warm-700 hover:border-warm-300"
                    }`}
                    aria-pressed={selectedBookings.includes(booking.id)}
                  >
                    <span>{SERVICE_LABELS[booking.service_type as ServiceType] ?? booking.service_type} · {formatDate(booking.start_time)}</span>
                    <span className="font-bold currency">${booking.price.toFixed(2)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {selectedClient && completedBookings.length === 0 && (
            <p className="text-sm text-warm-400">No completed bookings found for this client.</p>
          )}
          <Input label="Due date (optional)" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          {selectedBookings.length > 0 && (
            <div className="flex justify-between items-center pt-3 border-t border-warm-200">
              <span className="font-bold text-warm-900">Total</span>
              <span className="text-xl font-bold currency text-warm-900">${selectedTotal.toFixed(2)}</span>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <Button onClick={handleCreate} loading={loading} disabled={selectedBookings.length === 0}>Create invoice</Button>
            <Button variant="ghost" onClick={() => router.back()}>Cancel</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
