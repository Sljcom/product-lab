"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Modal from "@/components/ui/Modal";

interface ClientFormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  notes: string;
}

interface ClientFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: ClientFormData) => void;
  initialData?: Partial<ClientFormData>;
  title?: string;
}

function ClientForm({
  open,
  onClose,
  onSave,
  initialData,
  title = "Add Client",
}: ClientFormProps) {
  const [form, setForm] = useState<ClientFormData>({
    name: initialData?.name ?? "",
    email: initialData?.email ?? "",
    company: initialData?.company ?? "",
    phone: initialData?.phone ?? "",
    notes: initialData?.notes ?? "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ClientFormData, string>>>({});

  const handleChange = (field: keyof ClientFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<Record<keyof ClientFormData, string>> = {};
    if (!form.name.trim()) newErrors.name = "Client name is required";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Invalid email address";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave(form);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Client Name"
          name="name"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="e.g., Sarah Thompson"
          required
          error={errors.name}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder="sarah@example.com"
          error={errors.email}
        />
        <Input
          label="Company"
          name="company"
          value={form.company}
          onChange={(e) => handleChange("company", e.target.value)}
          placeholder="Acme Corp (optional)"
        />
        <Input
          label="Phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          placeholder="+1 (555) 123-4567"
        />
        <Textarea
          label="Notes"
          name="notes"
          value={form.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
          placeholder="Any notes about this client..."
          rows={3}
        />
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            <UserPlus className="h-4 w-4" />
            {initialData ? "Save Changes" : "Add Client"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default ClientForm;
