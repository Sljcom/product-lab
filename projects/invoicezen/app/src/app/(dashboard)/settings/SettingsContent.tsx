"use client";

import { useState } from "react";
import { updateProfile, deleteAccount, exportData } from "@/actions/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { PageHeader } from "@/components/shared/PageHeader";
import { Modal } from "@/components/ui/modal";
import { CURRENCIES, PAYMENT_TERMS_OPTIONS, PLAN_FEATURES } from "@/lib/constants";
import type { Profile, Address } from "@/types/database";
import { Save, Trash2, Download, Loader2, Crown, AlertTriangle } from "lucide-react";

interface SettingsContentProps {
  profile: Profile;
  userEmail: string;
}

export function SettingsContent({ profile, userEmail }: SettingsContentProps) {
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const address = profile.business_address as Address | null;

  async function handleSave(formData: FormData) {
    setSaving(true);
    setMessage(null);
    const result = await updateProfile(formData);
    setSaving(false);
    if (result?.error) {
      setMessage({ type: "error", text: result.error });
    } else {
      setMessage({ type: "success", text: "Settings saved" });
    }
  }

  async function handleExport() {
    setExporting(true);
    const data = await exportData();
    setExporting(false);
    if ("error" in data) return;

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoicezen-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleDelete() {
    await deleteAccount();
  }

  const isPro = profile.plan !== "free";
  const planInfo = isPro ? PLAN_FEATURES.pro : PLAN_FEATURES.free;

  return (
    <div>
      <PageHeader title="Settings" description="Manage your business profile and account" />

      {message && (
        <div className={`mb-6 rounded-lg p-3 text-sm ${
          message.type === "success" ? "bg-success-50 text-success-700" : "bg-danger-50 text-danger-700"
        }`}>
          {message.text}
        </div>
      )}

      <form action={handleSave} className="space-y-6">
        {/* Business Profile */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Business Profile</h2>
          <div className="space-y-4">
            <Input
              label="Business Name"
              name="business_name"
              defaultValue={profile.business_name}
              required
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Email"
                name="business_email"
                type="email"
                defaultValue={profile.business_email ?? userEmail}
              />
              <Input
                label="Phone"
                name="business_phone"
                type="tel"
                defaultValue={profile.business_phone ?? ""}
              />
            </div>
            <Input
              label="Street Address"
              name="street"
              defaultValue={address?.street ?? ""}
            />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Input label="City" name="city" defaultValue={address?.city ?? ""} />
              <Input label="State" name="state" defaultValue={address?.state ?? ""} />
              <Input label="ZIP" name="zip" defaultValue={address?.zip ?? ""} />
              <Input label="Country" name="country" defaultValue={address?.country ?? ""} />
            </div>
          </div>
        </div>

        {/* Invoice Defaults */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Invoice Defaults</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Select
                label="Currency"
                name="default_currency"
                defaultValue={profile.default_currency ?? "USD"}
                options={CURRENCIES.map(c => ({ value: c.value, label: c.label }))}
              />
              <Input
                label="Tax Rate (%)"
                name="default_tax_rate"
                type="number"
                step="0.01"
                defaultValue={String(profile.default_tax_rate ?? 0)}
              />
              <Select
                label="Payment Terms"
                name="default_payment_terms"
                defaultValue={profile.default_payment_terms ?? "Net 30"}
                options={PAYMENT_TERMS_OPTIONS.map(t => ({ value: t.value, label: t.label }))}
              />
            </div>
            <Textarea
              label="Default Invoice Notes"
              name="default_notes"
              defaultValue={profile.default_notes ?? ""}
              placeholder="Payment instructions, thank you message, etc."
            />
          </div>
        </div>

        <Button type="submit" disabled={saving}>
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Changes
        </Button>
      </form>

      {/* Plan */}
      <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Plan</h2>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              {profile.plan !== "free" && <Crown className="h-5 w-5 text-amber-500" />}
              <span className="font-medium capitalize text-gray-900">{profile.plan} Plan</span>
            </div>
            <p className="mt-1 text-sm text-gray-500">
              {isPro
                ? "Unlimited invoices"
                : `${profile.invoice_count_this_month}/${planInfo.invoicesPerMonth} invoices this month`}
            </p>
          </div>
          {profile.plan === "free" && (
            <Button variant="secondary" onClick={() => window.location.href = "/pricing"}>
              Upgrade to Pro
            </Button>
          )}
        </div>
      </div>

      {/* Data & Account */}
      <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Data & Account</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Export Your Data</p>
              <p className="text-sm text-gray-500">Download all your data as JSON</p>
            </div>
            <Button variant="secondary" onClick={handleExport} disabled={exporting}>
              {exporting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              Export
            </Button>
          </div>
          <div className="border-t border-gray-200 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-danger-600">Delete Account</p>
                <p className="text-sm text-gray-500">Permanently delete your account and all data</p>
              </div>
              <Button variant="danger" onClick={() => setShowDelete(true)}>
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Modal open={showDelete} onClose={() => setShowDelete(false)} title="Delete Account">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger-500" />
          <div>
            <p className="text-sm text-gray-700">
              This will permanently delete your account, all invoices, clients, and data. This action cannot be undone.
            </p>
            <div className="mt-4 flex gap-3">
              <Button variant="danger" onClick={handleDelete}>
                Yes, delete everything
              </Button>
              <Button variant="ghost" onClick={() => setShowDelete(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
