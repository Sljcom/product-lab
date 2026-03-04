"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { updateProfileSchema } from "@/lib/validation";
import type { Database } from "@/types/database";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Spinner } from "@/components/ui/Spinner";

type Profile = Database["public"]["Tables"]["profiles"]["Row"];

interface FormErrors {
  name?: string;
  bio?: string;
  location?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const supabase = createClient();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [formErrors, setFormErrors] = useState<FormErrors>({});

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth");
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (cancelled) return;

      if (error || !data) {
        setErrorMessage("Failed to load profile.");
        setLoading(false);
        return;
      }

      setProfile(data);
      setName(data.name);
      setBio(data.bio ?? "");
      setLocation(data.location ?? "");
      setLoading(false);
    }

    fetchProfile();

    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function clearMessages() {
    setSuccessMessage("");
    setErrorMessage("");
    setFormErrors({});
  }

  async function handleSave() {
    clearMessages();

    const result = updateProfileSchema.safeParse({ name, bio, location });
    if (!result.success) {
      const flat = result.error.flatten();
      setFormErrors({
        name: flat.fieldErrors.name?.[0],
        bio: flat.fieldErrors.bio?.[0],
        location: flat.fieldErrors.location?.[0],
      });
      return;
    }

    setSaving(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setErrorMessage("You must be signed in to update your profile.");
      setSaving(false);
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .update({
        name: result.data.name,
        bio: result.data.bio ?? null,
        location: result.data.location ?? null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      setErrorMessage("Failed to update profile. Please try again.");
    } else {
      setSuccessMessage("Profile updated successfully.");
    }

    setSaving(false);
  }

  async function handleExport() {
    clearMessages();
    setExporting(true);

    try {
      const response = await fetch("/api/account/export");

      if (!response.ok) {
        setErrorMessage("Failed to export data. Please try again.");
        setExporting(false);
        return;
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `hobbyhub-export-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
    } catch {
      setErrorMessage("Failed to export data. Please try again.");
    }

    setExporting(false);
  }

  async function handleDeleteAccount() {
    clearMessages();
    setDeleting(true);

    try {
      const response = await fetch("/api/account", { method: "DELETE" });

      if (!response.ok) {
        setErrorMessage("Failed to delete account. Please try again.");
        setDeleting(false);
        setDeleteModalOpen(false);
        return;
      }

      await supabase.auth.signOut();
      router.push("/");
    } catch {
      setErrorMessage("Failed to delete account. Please try again.");
      setDeleting(false);
      setDeleteModalOpen(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-gray-600">
          Unable to load profile.{" "}
          <a href="/auth" className="text-blue-600 underline hover:text-blue-800">
            Sign in
          </a>{" "}
          to continue.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
      <p className="mt-2 text-sm text-gray-600">
        Manage your personal information, export your data, or delete your
        account.
      </p>

      {successMessage && (
        <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {errorMessage}
        </div>
      )}

      {/* Profile Form */}
      <Card className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">
          Personal Information
        </h2>
        <div className="mt-6 space-y-5">
          <Input
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={formErrors.name}
            placeholder="Your display name"
            maxLength={100}
          />
          <Textarea
            label="Bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            error={formErrors.bio}
            placeholder="Tell others a little about yourself..."
            maxLength={500}
          />
          <Input
            label="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            error={formErrors.location}
            placeholder="City or region (e.g., San Francisco, CA)"
            maxLength={200}
          />
        </div>
        <div className="mt-6">
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </Card>

      {/* Data Export */}
      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-gray-900">Export My Data</h2>
        <p className="mt-2 text-sm text-gray-600">
          Download a JSON file containing all of your personal data, including
          your profile, group memberships, events, and RSVPs.
        </p>
        <div className="mt-4">
          <Button
            variant="outline"
            onClick={handleExport}
            disabled={exporting}
          >
            {exporting ? "Exporting..." : "Export My Data"}
          </Button>
        </div>
      </Card>

      {/* Delete Account */}
      <Card className="mt-6 border-red-200">
        <h2 className="text-lg font-semibold text-red-900">Danger Zone</h2>
        <p className="mt-2 text-sm text-gray-600">
          Permanently delete your account and all associated data. This action
          cannot be undone. Your profile, group memberships, events, and RSVPs
          will be permanently removed.
        </p>
        <div className="mt-4">
          <Button
            variant="danger"
            onClick={() => setDeleteModalOpen(true)}
          >
            Delete Account
          </Button>
        </div>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Account"
      >
        <p className="text-sm text-gray-600">
          Are you sure you want to delete your account? This will permanently
          remove all your data, including your profile, group memberships,
          events you created, and RSVP history. This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => setDeleteModalOpen(false)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleDeleteAccount}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Yes, Delete My Account"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
