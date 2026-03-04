import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const proposalSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  description: z.string().max(500).optional(),
  location: z.string().max(200).optional(),
});

type ProposalFormData = z.infer<typeof proposalSchema>;

interface ProposeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPropose: (data: { name: string; description?: string; location?: string }) => void;
}

export function ProposeModal({ isOpen, onClose, onPropose }: ProposeModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProposalFormData>({
    resolver: zodResolver(proposalSchema),
  });

  const onSubmit = (data: ProposalFormData) => {
    onPropose({
      name: data.name,
      description: data.description || undefined,
      location: data.location || undefined,
    });
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Propose an Activity">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Activity Name"
          placeholder="Street food tour in La Boqueria"
          error={errors.name?.message}
          {...register("name")}
        />

        <div className="space-y-1">
          <label htmlFor="proposal-description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="proposal-description"
            rows={2}
            placeholder="Why should we do this?"
            className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 placeholder:text-gray-400"
            {...register("description")}
          />
        </div>

        <Input
          label="Location"
          placeholder="La Rambla, Barcelona"
          error={errors.location?.message}
          {...register("location")}
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button type="submit">Propose</Button>
        </div>
      </form>
    </Modal>
  );
}
