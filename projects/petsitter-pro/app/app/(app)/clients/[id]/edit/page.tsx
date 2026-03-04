"use client";

import { use, useEffect, useState } from "react";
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

interface Props { params: Promise<{ id: string }> }

export default function EditClientPage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const addToast = useUIStore((s) => s.addToast);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "",
    emergency_contact: "", billing_notes: "", key_access_notes: "",
  });

  useEffect(() => {
    const supabase = createClient();
    setLoading(true);
    supabase.from("clients").select("*").eq("id", id).single().then(({ data }) => {
      if (data) {
        setForm({
          name: data.name ?? "",
          email: data.email ?? "",
          phone: data.phone ?? "",
          address: data.address ?? "",
          emergency_contact: data.emergency_contact ?? "",
          billing_notes: data.billing_notes ?? "",
          key_access_notes: data.key_access_notes ?? "",
        });
      }
      setLoading(false);
    });
  }, [id]);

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
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase.from("clients").update(result.data).eq("id", id);
    if (error) {
      addToast(error.message, "error");
    } else {
      addToast("Client updated!", "success");
      router.push(`/clients/${id}`);
    }
    setSaving(false);
  };

  if (loading) return <div className="text-sm text-warm-600">Loading...</div>;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href={`/clients/${id}`} className="text-warm-400 hover:text-warm-900 transition-colors" aria-label="Back to client">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="section-title">Edit Client</h1>
      </div>
      <Card padding="lg">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input label="Full name *" value={form.name} onChange={set("name")} error={errors.name} required />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} />
            <Input label="Phone" type="tel" value={form.phone} onChange={set("phone")} error={errors.phone} />
          </div>
          <Input label="Address" value={form.address} onChange={set("address")} error={errors.address} />
          <Input label="Emergency contact" value={form.emergency_contact} onChange={set("emergency_contact")} error={errors.emergency_contact} />
          <Textarea label="Key / access notes" value={form.key_access_notes} onChange={set("key_access_notes")} rows={2} />
          <Textarea label="Billing notes" value={form.billing_notes} onChange={set("billing_notes")} rows={2} />
          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={saving}>Save changes</Button>
            <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
