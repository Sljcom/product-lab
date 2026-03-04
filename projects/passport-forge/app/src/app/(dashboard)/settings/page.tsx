"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useProfile, useUpdateProfile } from "@/hooks/useProfile";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Skeleton from "@/components/ui/Skeleton";
import Modal from "@/components/ui/Modal";
import ColorPicker from "@/components/ui/ColorPicker";

export default function SettingsPage() {
  const router = useRouter();
  const { data: profile, isLoading: loading } = useProfile();
  const updateProfile = useUpdateProfile();

  const [fullName, setFullName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [brandDescription, setBrandDescription] = useState("");
  const [brandWebsite, setBrandWebsite] = useState("");
  const [defaultCountry, setDefaultCountry] = useState("");
  const [brandAccentColor, setBrandAccentColor] = useState<string | null>(null);
  const [websiteError, setWebsiteError] = useState("");
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name);
      setBrandName(profile.brand_name);
      setBrandDescription(profile.brand_description ?? "");
      setBrandWebsite(profile.brand_website ?? "");
      setBrandAccentColor(profile.brand_accent_color);
      setDefaultCountry(profile.default_country ?? "");
    }
  }, [profile]);

  async function handleSave() {
    setWebsiteError("");

    if (brandWebsite) {
      try {
        new URL(brandWebsite);
      } catch {
        setWebsiteError("Must be a valid URL (e.g. https://yourbrand.com)");
        return;
      }
      if (!brandWebsite.startsWith("https://")) {
        setWebsiteError("URL must use HTTPS (e.g. https://yourbrand.com)");
        return;
      }
    }

    if (!profile) return;
    const isPro = profile.plan === "pro" || profile.plan === "studio";
    updateProfile.mutate({
      full_name: fullName,
      brand_name: brandName,
      brand_description: brandDescription || null,
      brand_website: brandWebsite || null,
      ...(isPro ? { brand_accent_color: brandAccentColor } : {}),
      default_country: defaultCountry || null,
    });
  }

  async function handleDeleteAccount() {
    const res = await fetch("/api/account/delete", { method: "DELETE" });
    if (res.ok) {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/");
    }
  }

  async function handleExportData() {
    const res = await fetch("/api/account/export");
    const data = await res.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `passport-forge-data-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="font-serif text-2xl text-ink">Settings</h1>

      {/* Profile section */}
      <Card>
        <h2 className="font-medium text-ink mb-4">Profile</h2>
        <div className="space-y-4">
          <Input
            label="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Input
            label="Email"
            value={profile.email}
            disabled
            hint="Contact support to change your email."
          />
        </div>
      </Card>

      {/* Brand section */}
      <Card>
        <h2 className="font-medium text-ink mb-4">Brand</h2>
        <div className="space-y-4">
          <Input
            label="Brand name"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
          />
          <Textarea
            label="Brand description"
            value={brandDescription}
            onChange={(e) => setBrandDescription(e.target.value)}
            hint="Appears on your passport pages."
          />
          <Input
            label="Website"
            type="url"
            value={brandWebsite}
            onChange={(e) => {
              setBrandWebsite(e.target.value);
              if (websiteError) setWebsiteError("");
            }}
            placeholder="https://yourbrand.com"
            hint={websiteError ? undefined : "Must use HTTPS. Shown on your passport pages."}
            error={websiteError || undefined}
          />
          {/* Accent color — Pro/Studio only */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <label className="text-sm font-medium text-charcoal">
                Passport accent color
              </label>
              {profile.plan === "free" && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium rounded-pill bg-craft-gold-light text-craft-gold border border-craft-gold">
                  <Lock className="h-2.5 w-2.5" />
                  Pro
                </span>
              )}
            </div>
            {profile.plan === "free" ? (
              <div className="rounded-button bg-mist border border-cloud p-3">
                <p className="text-sm text-slate">
                  Customize the accent color on your public passport pages.{" "}
                  <Link href="/billing" className="text-forge-teal hover:underline font-medium">
                    Upgrade to Pro
                  </Link>{" "}
                  to unlock custom branding.
                </p>
              </div>
            ) : (
              <>
                <ColorPicker
                  value={brandAccentColor}
                  onChange={setBrandAccentColor}
                />
                <p className="text-xs text-slate mt-1.5">
                  Applied to section dividers, icons, and accents on your passport pages.
                </p>
              </>
            )}
          </div>
        </div>
        <div className="mt-4">
          <Button onClick={handleSave} loading={updateProfile.isPending}>
            Save Changes
          </Button>
        </div>
      </Card>

      {/* Data & Privacy */}
      <Card>
        <h2 className="font-medium text-ink mb-4">Data & Privacy</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm text-ink">Export your data</p>
              <p className="text-xs text-slate">Download all your account data as JSON.</p>
            </div>
            <Button variant="secondary" size="sm" onClick={handleExportData}>
              Export Data
            </Button>
          </div>
          <div className="border-t border-cloud" />
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm text-error">Delete account</p>
              <p className="text-xs text-slate">Permanently delete your account and all data.</p>
            </div>
            <Button variant="danger" size="sm" onClick={() => setDeleteModal(true)}>
              Delete Account
            </Button>
          </div>
        </div>
      </Card>

      <Modal open={deleteModal} onClose={() => setDeleteModal(false)} title="Delete Account" size="sm">
        <p className="text-sm text-charcoal mb-4">
          This will permanently delete your account, all products, passport pages, and QR codes.
          This cannot be undone.
        </p>
        <Input
          label='Type "DELETE" to confirm'
          value={deleteConfirm}
          onChange={(e) => setDeleteConfirm(e.target.value)}
          placeholder="DELETE"
        />
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="ghost" onClick={() => setDeleteModal(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleDeleteAccount}
            disabled={deleteConfirm !== "DELETE"}
          >
            Delete My Account
          </Button>
        </div>
      </Modal>
    </div>
  );
}
