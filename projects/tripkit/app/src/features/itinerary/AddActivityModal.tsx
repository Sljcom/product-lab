import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { ACTIVITY_CATEGORIES, type ActivityCategory } from "@/types/trip";

const activitySchema = z.object({
  name: z.string().min(1, "Activity name is required").max(200),
  location: z.string().max(200).optional(),
  start_time: z.string().optional(),
  end_time: z.string().optional(),
  category: z.string(),
  notes: z.string().max(500).optional(),
});

type ActivityFormData = z.infer<typeof activitySchema>;

interface AddActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: ActivityFormData & { category: ActivityCategory }) => void;
  dayLabel: string;
}

export function AddActivityModal({ isOpen, onClose, onAdd, dayLabel }: AddActivityModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ActivityFormData>({
    resolver: zodResolver(activitySchema),
    defaultValues: { category: "activity" },
  });

  function onSubmit(data: ActivityFormData) {
    onAdd({ ...data, category: data.category as ActivityCategory });
    reset();
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Add Activity — ${dayLabel}`}>
      <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="space-y-4">
        <Input
          label="Activity Name"
          placeholder="e.g., Visit the Colosseum"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Location (optional)"
          placeholder="e.g., Piazza del Colosseo"
          {...register("location")}
        />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Start Time" type="time" {...register("start_time")} />
          <Input label="End Time" type="time" {...register("end_time")} />
        </div>
        <Select
          label="Category"
          options={ACTIVITY_CATEGORIES.map((c) => ({ value: c.value, label: `${c.emoji} ${c.label}` }))}
          {...register("category")}
        />
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Notes (optional)</label>
          <textarea
            placeholder="Any details..."
            className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            rows={2}
            {...register("notes")}
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Add Activity</Button>
        </div>
      </form>
    </Modal>
  );
}
