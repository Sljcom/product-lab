"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { clientSchema } from "@/lib/validators";
import { useUIStore } from "@/stores/ui";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewClientPage() {
  const router = useRouter();
  const addToast = useUIStore((s) => s.addToast);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "",
    emergency_contact: "", billing_notes: "", key_access_notes: "",
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = clientSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) fieldErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/login"); return; }
    const { data, error } = await supabase.from("clients").insert({
      ...result.data,
      sitter_id: user.id,
    }).select("id").single();
    if (error) {
      addToast(error.message, "error");
      setLoading(false);
    } else {
      addToast("Client added!", "success");
      router.push(`/clients/${data.id}`);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/clients" className="text-warm-400 hover:text-warm-900 transition-colors" aria-label="Back to clients">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="section-title">New Client</h1>
      </div>
      <Card padding="lg">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input label="Full name *" value={form.name} onChange={set("name")} error={errors.name} required />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} />
            <Input label="Phone" type="tel" value={form.phone} onChange={set("phone")} error={errors.phone} />
          </div>
          <Input label="Address" value={form.address} onChange={set("address")} error={errors.address} />
          <Input label="Emergency contact" value={form.emergency_contact} onChange={set("emergency_contact")} error={errors.emergency_contact} hint="Name and phone number" />
          <Textarea label="Key / access notes" value={form.key_access_notes} onChange={set("key_access_notes")} error={errors.key_access_notes} rows={2} hint="Gate codes, spare key location, etc." />
          <Textarea label="Billing notes" value={form.billing_notes} onChange={set("billing_notes")} error={errors.billing_notes} rows={2} />
          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={loading}>Save client</Button>
            <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
