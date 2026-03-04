import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { clientSchema } from "@/lib/schemas";
import type { ClientFormData } from "@/types/client";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";

interface ClientFormProps {
  defaultValues?: Partial<ClientFormData>;
  onSubmit: (data: ClientFormData) => void;
  loading?: boolean;
  submitLabel?: string;
}

function ClientForm({
  defaultValues,
  onSubmit,
  loading = false,
  submitLabel = "Save Client",
}: ClientFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      notes: "",
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Name"
        {...register("name")}
        error={errors.name?.message}
        placeholder="Client name"
      />
      <Input
        label="Email"
        type="email"
        {...register("email")}
        error={errors.email?.message}
        placeholder="client@example.com"
      />
      <Input
        label="Company"
        {...register("company")}
        error={errors.company?.message}
        placeholder="Company name (optional)"
      />
      <Input
        label="Phone"
        type="tel"
        {...register("phone")}
        error={errors.phone?.message}
        placeholder="Phone number (optional)"
      />
      <Textarea
        label="Notes"
        {...register("notes")}
        error={errors.notes?.message}
        placeholder="Any notes about this client..."
      />
      <Button type="submit" loading={loading} className="w-full">
        {submitLabel}
      </Button>
    </form>
  );
}

export default ClientForm;
