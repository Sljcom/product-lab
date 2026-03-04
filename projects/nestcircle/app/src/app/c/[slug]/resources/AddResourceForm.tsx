"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addResource } from "@/app/actions/resource";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import { Plus, X } from "lucide-react";

interface AddResourceFormProps {
  circleSlug: string;
}

function AddResourceForm({ circleSlug }: AddResourceFormProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.set("title", title);
    if (url) formData.set("url", url);
    if (description) formData.set("description", description);
    if (category) formData.set("category", category);

    const result = await addResource(circleSlug, formData);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setTitle("");
    setUrl("");
    setDescription("");
    setCategory("");
    setOpen(false);
    router.refresh();
  }

  if (!open) {
    return (
      <div className="mb-6 flex justify-end">
        <Button size="sm" onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Resource
        </Button>
      </div>
    );
  }

  return (
    <Card className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Add Resource</h3>
        <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600">
          <X className="h-5 w-5" />
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <Input
          placeholder="Resource title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <Input
          placeholder="URL (optional)"
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <Input
          placeholder="Category (e.g. Reading List, Tools)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <Input
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <Button variant="ghost" size="sm" type="button" onClick={() => setOpen(false)}>Cancel</Button>
          <Button size="sm" type="submit" loading={loading} disabled={!title.trim()}>Add</Button>
        </div>
      </form>
    </Card>
  );
}

export default AddResourceForm;
