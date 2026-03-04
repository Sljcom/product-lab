"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { accountSchema } from "@/lib/validators";
import { useUIStore } from "@/stores/ui";
import Link from "next/link";
import type { Metadata } from "next";

export default function AccountSettingsPage() {
  const addToast = useUIStore((s) => s.addToast);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ full_name: "", business_name: "", phone: "", booking_slug: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) return;
      supabase.from("sitters").select("*").eq("id", user.id).single().then(({ data }) => {
        if (data) setForm({
          full_name: data.full_name ?? "",
          business_name: data.business_name ?? "",
          phone: data.phone ?? "",
          booking_slug: data.booking_slug ?? "",
        });
        setLoading(false);
      });
    });
  }, []);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = accountSchema.safeParse(form);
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
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { error } = await supabase.from("sitters").update(result.data).eq("id", user.id);
    if (error) {
      addToast(error.message, "error");
    } else {
      addToast("Settings saved!", "success");
    }
    setSaving(false);
  };

  const tabs = [
    { href: "/settings/account", label: "Account" },
    { href: "/settings/subscription", label: "Subscription" },
    { href: "/settings/privacy", label: "Privacy & Data" },
  ];

  if (loading) return <div className="text-sm text-warm-600">Loading...</div>;

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="section-title">Settings</h1>
      <div className="flex gap-1 border-b border-warm-200">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className="px-4 py-2 text-sm font-medium text-warm-900 border-b-2 border-teal -mb-px"
            aria-current={tab.href === "/settings/account" ? "page" : undefined}
          >
            {tab.label}
          </Link>
        ))}
      </div>
      <Card padding="lg">
        <h2 className="font-bold text-warm-900 mb-4">Profile</h2>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input label="Full name *" value={form.full_name} onChange={set("full_name")} error={errors.full_name} required />
          <Input label="Business name" value={form.business_name} onChange={set("business_name")} error={errors.business_name} hint="Shown on invoices and visit reports" />
          <Input label="Phone" type="tel" value={form.phone} onChange={set("phone")} />
          <Input
            label="Booking link slug"
            value={form.booking_slug}
            onChange={set("booking_slug")}
            error={errors.booking_slug}
            hint="Clients can request bookings at /book/[slug]"
            placeholder="your-name"
          />
          <Button type="submit" loading={saving}>Save changes</Button>
        </form>
      </Card>
    </div>
  );
}
