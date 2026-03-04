"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Settings, User, CreditCard, Download, AlertTriangle } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/stores/toastStore";
import { createClient } from "@/lib/supabase/client";
import { taxProfileSchema } from "@/lib/schemas";
import type { TaxProfileFormData } from "@/types/tax";

const US_STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"];

const FILING_STATUS_OPTIONS = [
  { value: "single", label: "Single" },
  { value: "mfj", label: "Married Filing Jointly" },
  { value: "hoh", label: "Head of Household" },
];

export default function SettingsPage() {
  const supabase = createClient();
  const router = useRouter();
  const toast = useToast();
  const [userEmail, setUserEmail] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<TaxProfileFormData>({
    resolver: zodResolver(taxProfileSchema),
    defaultValues: { filing_status: "single", w2_income_estimate: 0, state: "CA" },
  });

  useEffect(() => {
    void (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserEmail(user.email ?? "");
        const { data: profile } = await supabase.from("tax_profiles").select("*").eq("user_id", user.id).maybeSingle();
        if (profile) {
          reset({
            filing_status: profile.filing_status as TaxProfileFormData["filing_status"],
            w2_income_estimate: Number(profile.w2_income_estimate),
            state: profile.state,
          });
        }
      }
    })();
  }, [supabase, reset]);

  const onSaveTaxProfile = async (data: TaxProfileFormData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { error } = await supabase.from("tax_profiles").upsert({ user_id: user.id, ...data });
    if (error) { toast.error("Failed to save."); return; }
    toast.success("Tax profile saved!");
  };

  const handleExportData = async () => {
    try {
      const res = await fetch("/api/export/data");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `gigledger-data-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Data exported!");
    } catch {
      toast.error("Export failed.");
    }
  };

  const handleDeleteAccount = async () => {
    if (!deleteConfirm) { setDeleteConfirm(true); return; }
    setDeletingAccount(true);
    try {
      const res = await fetch("/api/account", { method: "DELETE" });
      if (!res.ok) { toast.error("Failed to delete account."); return; }
      await supabase.auth.signOut();
      router.push("/");
    } catch {
      toast.error("Failed to delete account.");
    } finally {
      setDeletingAccount(false);
    }
  };

  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      </div>

      <div className="space-y-5">
        {/* Account */}
        <Card>
          <CardHeader title="Account" />
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">Email</p>
              <p className="text-sm text-gray-500 bg-gray-50 rounded-lg px-3 py-2">{userEmail}</p>
            </div>
          </div>
        </Card>

        {/* Tax profile */}
        <Card>
          <CardHeader title="Tax profile" subtitle="Used for quarterly tax estimates" />
          <form onSubmit={handleSubmit(onSaveTaxProfile)} className="space-y-4" noValidate>
            <Select
              label="Filing status"
              options={FILING_STATUS_OPTIONS}
              error={errors.filing_status?.message}
              {...register("filing_status")}
            />
            <Input
              label="Annual W-2 income estimate"
              type="number"
              min="0"
              step="1000"
              hint="If you have a W-2 job, enter estimated annual salary. 0 if gig-only."
              error={errors.w2_income_estimate?.message}
              {...register("w2_income_estimate", { valueAsNumber: true })}
            />
            <Select
              label="State"
              options={US_STATES.map(s => ({ value: s, label: s }))}
              error={errors.state?.message}
              {...register("state")}
            />
            <Button type="submit" variant="primary" size="sm" loading={isSubmitting}>Save tax profile</Button>
          </form>
        </Card>

        {/* Data & Privacy */}
        <Card>
          <CardHeader title="Data & Privacy" />
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">Export your data</p>
              <p className="text-xs text-gray-500 mb-2">Download all your GigLedger data as a JSON file.</p>
              <Button variant="outline" size="sm" onClick={handleExportData}>
                <Download size={16} />
                Export data (JSON)
              </Button>
            </div>
            <a href="/api/export/pdf" className="inline-flex items-center gap-2 text-sm text-sage font-medium hover:underline">
              <Download size={14} />
              Download PDF report
            </a>
          </div>
        </Card>

        {/* Danger zone */}
        <Card className="border border-expense">
          <CardHeader title="Danger zone" />
          <div>
            <p className="text-sm text-gray-600 mb-3">
              Permanently delete your account and all associated data. This cannot be undone.
            </p>
            {deleteConfirm && (
              <div className="mb-3 p-3 bg-red-50 border border-expense rounded-lg flex gap-2">
                <AlertTriangle size={16} className="text-expense shrink-0 mt-0.5" />
                <p className="text-sm text-expense">
                  This will permanently delete all your income, expense, mileage data, and close your account. Click again to confirm.
                </p>
              </div>
            )}
            <Button
              variant="danger"
              size="sm"
              loading={deletingAccount}
              onClick={handleDeleteAccount}
            >
              {deleteConfirm ? "Yes, permanently delete account" : "Delete account"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
