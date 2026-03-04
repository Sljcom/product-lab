"use client";

import { use, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { bookingRequestSchema } from "@/lib/validators";
import Logo from "@/components/illustrations/Logo";

interface Props { params: Promise<{ slug: string }> }

const SERVICE_OPTIONS = [
  { value: "walk", label: "Dog Walk" },
  { value: "drop-in", label: "Drop-In Visit" },
  { value: "overnight", label: "Overnight Stay" },
  { value: "daycare", label: "Doggy Daycare" },
];

export default function BookingRequestPage({ params }: Props) {
  const { slug } = use(params);
  const [sitter, setSitter] = useState<{ id: string; full_name: string; business_name: string | null } | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    client_name: "", client_email: "", client_phone: "",
    pet_name: "", service_type: "", preferred_dates: "", notes: "",
  });

  useEffect(() => {
    const supabase = createClient();
    supabase.from("sitters").select("id, full_name, business_name").eq("booking_slug", slug).single()
      .then(({ data }) => setSitter(data));
  }, [slug]);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = bookingRequestSchema.safeParse(form);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check your input.");
      return;
    }
    setError("");
    setLoading(true);
    const supabase = createClient();
    const { error: dbError } = await supabase.from("booking_requests").insert({
      ...result.data,
      sitter_id: sitter!.id,
    });
    if (dbError) {
      setError(dbError.message);
      setLoading(false);
    } else {
      setSubmitted(true);
    }
  };

  if (!sitter) return (
    <div className="min-h-screen bg-warm-100 flex items-center justify-center px-4">
      <p className="text-warm-600">Loading...</p>
    </div>
  );

  const sitterName = sitter.business_name || sitter.full_name;

  if (submitted) {
    return (
      <div className="min-h-screen bg-warm-100 flex items-center justify-center px-4">
        <div className="max-w-sm w-full text-center">
          <div className="h-16 w-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="#2D8C7C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-warm-900 mb-2">Request sent!</h1>
          <p className="text-warm-600">{sitterName} will review your booking request and get back to you soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-100 py-12 px-4">
      <div className="max-w-lg mx-auto">
        <div className="flex justify-center mb-8">
          <Logo size="md" />
        </div>
        <Card padding="lg">
          <h1 className="text-2xl font-bold text-warm-900 mb-1">Book with {sitterName}</h1>
          <p className="text-sm text-warm-600 mb-6">Fill in your details and your preferred dates. {sitterName} will confirm your booking.</p>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Your name *" value={form.client_name} onChange={set("client_name")} required />
              <Input label="Email *" type="email" value={form.client_email} onChange={set("client_email")} required />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Phone" type="tel" value={form.client_phone} onChange={set("client_phone")} />
              <Input label="Pet name" value={form.pet_name} onChange={set("pet_name")} />
            </div>
            <Select
              label="Service type"
              options={SERVICE_OPTIONS}
              placeholder="Select a service..."
              value={form.service_type}
              onChange={set("service_type")}
            />
            <Input label="Preferred dates" value={form.preferred_dates} onChange={set("preferred_dates")} placeholder="E.g., Mon-Fri next week, June 15-17..." />
            <Textarea label="Additional notes" value={form.notes} onChange={set("notes")} rows={3} placeholder="Anything else we should know?" />
            {error && <p role="alert" className="text-sm text-danger">{error}</p>}
            <Button type="submit" fullWidth size="lg" loading={loading}>Send booking request</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
