"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Spinner } from "@/components/ui/Spinner";
import {
  GROUP_CATEGORIES,
  MAX_GROUP_NAME_LENGTH,
  MAX_DESCRIPTION_LENGTH,
  MAX_LOCATION_LENGTH,
} from "@/lib/constants";
import type { Database } from "@/types/database";

type Group = Database["public"]["Tables"]["groups"]["Row"];

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function EditGroupPage({ params }: PageProps) {
  const { slug } = use(params);
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  useEffect(() => {
    async function fetchGroup() {
      try {
        const res = await fetch(`/api/groups/${slug}`);
        if (!res.ok) {
          if (res.status === 404) {
            router.replace("/groups");
            return;
          }
          throw new Error("Failed to load group");
        }

        const group: Group = await res.json();
        setName(group.name);
        setDescription(group.description ?? "");
        setCategory(group.category);
        setLocation(group.location);
        setIsPublic(group.is_public);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load group");
      } finally {
        setLoading(false);
      }
    }

    fetchGroup();
  }, [slug, router]);

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const res = await fetch(`/api/groups/${slug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description: description || null,
          category,
          location,
          is_public: isPublic,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to update group");
      }

      const updated: Group = await res.json();
      router.push(`/groups/${updated.slug}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSaving(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);

    try {
      const res = await fetch(`/api/groups/${slug}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to delete group");
      }

      router.push("/groups");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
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

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">Edit Group</h1>
      <p className="mt-1 text-sm text-gray-600">
        Update your group settings and details.
      </p>

      <form onSubmit={handleSave}>
        <Card className="mt-6">
          <div className="space-y-4">
            <Input
              label="Group Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={MAX_GROUP_NAME_LENGTH}
              placeholder="e.g. Austin Pickleball League"
            />

            <Textarea
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={MAX_DESCRIPTION_LENGTH}
              placeholder="Tell people what your group is about..."
            />

            <Select
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={GROUP_CATEGORIES.map((c) => c)}
              placeholder="Select a category"
            />

            <Input
              label="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              maxLength={MAX_LOCATION_LENGTH}
              placeholder="e.g. Austin, TX"
            />

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Visibility
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="visibility"
                    checked={isPublic}
                    onChange={() => setIsPublic(true)}
                  />
                  Public (discoverable)
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="visibility"
                    checked={!isPublic}
                    onChange={() => setIsPublic(false)}
                  />
                  Private (invite only)
                </label>
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push(`/groups/${slug}`)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={saving || !name || !category || !location}
              >
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </Card>
      </form>

      {/* Danger Zone */}
      <Card className="mt-8 border-red-200">
        <h2 className="text-lg font-semibold text-red-600">Danger Zone</h2>
        <p className="mt-1 text-sm text-gray-600">
          Deleting a group is permanent. All events, members, and RSVPs will be
          removed. This action cannot be undone.
        </p>
        <Button
          variant="danger"
          className="mt-4"
          onClick={() => setDeleteModalOpen(true)}
        >
          Delete Group
        </Button>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Group"
      >
        <p className="text-sm text-gray-600">
          Are you sure you want to delete this group? This will permanently remove
          all events, members, and RSVPs. This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => setDeleteModalOpen(false)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? "Deleting..." : "Delete Group"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
