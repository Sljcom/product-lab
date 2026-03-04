"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Textarea from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/client";
import { useUIStore } from "@/stores/ui";
import { SERVICE_LABELS, type ServiceType } from "@/types/booking";
import { ArrowLeft, MapPin, Camera, CheckCircle } from "lucide-react";

interface Props { params: Promise<{ id: string }> }

export default function BookingDetailPage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const addToast = useUIStore((s) => s.addToast);
  const [booking, setBooking] = useState<Record<string, unknown> | null>(null);
  const [report, setReport] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [reportNote, setReportNote] = useState("");
  const [savingReport, setSavingReport] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    Promise.all([
      supabase.from("bookings").select("*, clients(name, email)").eq("id", id).single(),
      supabase.from("visit_reports").select("*").eq("booking_id", id).single(),
    ]).then(([bRes, rRes]) => {
      setBooking(bRes.data as unknown as Record<string, unknown>);
      setReport(rRes.data as unknown as Record<string, unknown>);
      if (rRes.data?.note) setReportNote(rRes.data.note as string);
      setLoading(false);
    });
  }, [id]);

  const handleStatusUpdate = async (status: string) => {
    setUpdatingStatus(true);
    const supabase = createClient();
    const updatePayload: Record<string, unknown> = { status };
    if (status === "in-progress") updatePayload.checkin_at = new Date().toISOString();
    if (status === "completed") updatePayload.checkout_at = new Date().toISOString();
    const { error } = await supabase.from("bookings").update(updatePayload).eq("id", id);
    if (error) {
      addToast(error.message, "error");
    } else {
      setBooking((prev) => ({ ...prev!, status, ...updatePayload }));
      addToast(`Status updated to ${status}`, "success");
    }
    setUpdatingStatus(false);
  };

  const handleSaveReport = async () => {
    setSavingReport(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/login"); return; }
    if (report) {
      await supabase.from("visit_reports").update({ note: reportNote }).eq("id", report.id as string);
      addToast("Report updated!", "success");
    } else {
      const { data } = await supabase.from("visit_reports").insert({
        booking_id: id,
        sitter_id: user.id,
        note: reportNote,
        photo_urls: [],
      }).select().single();
      setReport(data as Record<string, unknown>);
      addToast("Visit report created!", "success");
    }
    setSavingReport(false);
  };

  const handleSendReport = async () => {
    const supabase = createClient();
    await supabase.from("visit_reports").update({ sent_at: new Date().toISOString() }).eq("booking_id", id);
    addToast("Report shared! (email delivery requires Resend setup)", "info");
  };

  if (loading) return <div className="text-sm text-warm-600">Loading...</div>;
  if (!booking) return <div className="text-sm text-danger">Booking not found.</div>;

  const client = booking.clients as { name: string; email: string } | null;
  const status = booking.status as string;
  const serviceLabel = SERVICE_LABELS[(booking.service_type as ServiceType)] ?? String(booking.service_type);
  const formatDate = (iso: string) => new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

  const statusVariant: Record<string, "teal" | "warning" | "success" | "danger"> = {
    upcoming: "teal",
    "in-progress": "warning",
    completed: "success",
    cancelled: "danger",
  };

  const reportToken = report?.share_token as string | undefined;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/calendar" className="text-warm-400 hover:text-warm-900 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="section-title flex-1 min-w-0">{serviceLabel}</h1>
        <Badge variant={statusVariant[status] ?? "default"}>{status}</Badge>
      </div>

      <Card>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-warm-600">Client</span>
            <span className="font-medium text-warm-900">{client?.name ?? "—"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-warm-600">Service</span>
            <span className="font-medium text-warm-900">{serviceLabel}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-warm-600">Start</span>
            <span className="font-medium text-warm-900">{formatDate(booking.start_time as string)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-warm-600">End</span>
            <span className="font-medium text-warm-900">{formatDate(booking.end_time as string)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-warm-600">Price</span>
            <span className="font-bold currency text-warm-900">${(booking.price as number).toFixed(2)}</span>
          </div>
        </div>
        {status === "upcoming" && (
          <div className="mt-4 pt-4 border-t border-warm-100 flex gap-3">
            <Button size="sm" onClick={() => handleStatusUpdate("in-progress")} loading={updatingStatus}>
              <MapPin size={14} /> Start visit
            </Button>
            <Button size="sm" variant="ghost" onClick={() => handleStatusUpdate("cancelled")}>Cancel</Button>
          </div>
        )}
        {status === "in-progress" && (
          <div className="mt-4 pt-4 border-t border-warm-100">
            <Button size="sm" onClick={() => handleStatusUpdate("completed")} loading={updatingStatus}>
              <CheckCircle size={14} /> Complete visit
            </Button>
          </div>
        )}
      </Card>

      {/* Visit Report */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <Camera size={18} className="text-teal" />
          <h2 className="font-bold text-warm-900">Visit Report</h2>
          {!!report?.sent_at && <Badge variant="success">Sent</Badge>}
        </div>
        <div className="space-y-4">
          <Textarea
            label="Visit note"
            placeholder="How did the visit go? Any updates for the pet owner?"
            value={reportNote}
            onChange={(e) => setReportNote(e.target.value)}
            rows={4}
          />
          <p className="text-xs text-warm-400">Photo upload requires Supabase Storage bucket setup.</p>
          <div className="flex gap-3">
            <Button size="sm" onClick={handleSaveReport} loading={savingReport}>Save report</Button>
            {report && !report.sent_at && (
              <Button size="sm" variant="outline" onClick={handleSendReport}>Share with client</Button>
            )}
            {reportToken && (
              <Link href={`/report/${reportToken}`} target="_blank" className="text-sm text-teal hover:underline self-center">
                Preview report
              </Link>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
