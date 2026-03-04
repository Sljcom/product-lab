import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import Logo from "@/components/illustrations/Logo";
import type { Metadata } from "next";

interface Props { params: Promise<{ token: string }> }

export const metadata: Metadata = { title: "Visit Report" };

export default async function PublicReportPage({ params }: Props) {
  const { token } = await params;
  const supabase = await createClient();

  const { data: report } = await supabase
    .from("visit_reports")
    .select("*, bookings(service_type, start_time, pets:pet_ids, clients(name)), sitters(business_name, full_name)")
    .eq("share_token", token)
    .single();

  if (!report) notFound();

  const booking = report.bookings as { service_type: string; start_time: string; clients: { name: string } | null } | null;
  const sitter = report.sitters as { business_name: string | null; full_name: string } | null;
  const sitterName = sitter?.business_name || sitter?.full_name || "Your pet sitter";
  const clientName = booking?.clients?.name ?? "Pet owner";
  const visitDate = booking?.start_time ? new Date(booking.start_time).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "";

  return (
    <div className="min-h-screen bg-warm-100 py-12 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="bg-teal rounded-2xl p-6 text-white mb-4">
          <div className="flex items-center justify-between mb-3">
            <Logo size="sm" showWordmark={false} />
            <p className="text-teal-light text-sm font-medium">{sitterName}</p>
          </div>
          <h1 className="text-2xl font-bold mb-1">Visit Report</h1>
          <p className="text-teal-light">Hi {clientName}! Here&apos;s how today&apos;s visit went.</p>
        </div>

        {/* Details */}
        <div className="bg-white rounded-2xl shadow-card p-5 mb-4">
          <div className="flex justify-between text-sm mb-3">
            <span className="text-warm-600">Service</span>
            <span className="font-medium capitalize">{booking?.service_type ?? "Visit"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-warm-600">Date</span>
            <span className="font-medium">{visitDate}</span>
          </div>
        </div>

        {/* Photos */}
        {report.photo_urls && report.photo_urls.length > 0 && (
          <div className="bg-white rounded-2xl shadow-card p-5 mb-4">
            <h2 className="font-bold text-warm-900 mb-3">Photos</h2>
            <div className="grid grid-cols-2 gap-2">
              {report.photo_urls.map((url: string, i: number) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-warm-100">
                  <Image src={url} alt={`Visit photo ${i + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Note */}
        {report.note && (
          <div className="bg-white rounded-2xl shadow-card p-5 mb-4">
            <h2 className="font-bold text-warm-900 mb-2">Visit Notes</h2>
            <p className="text-sm text-warm-700 whitespace-pre-wrap">{report.note}</p>
          </div>
        )}

        <p className="text-center text-xs text-warm-400 mt-6">
          Sent by {sitterName} via PetSitter Pro
        </p>
      </div>
    </div>
  );
}
