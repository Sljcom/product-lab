import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { CURRENCIES } from "@/core/utils/currency";

const expenseSchema = z.object({
  description: z.string().min(1, "Description is required").max(200),
  amount: z.string().min(1, "Amount is required"),
  currency: z.string().min(1, "Currency is required"),
  category: z.string().min(1, "Category is required"),
});

type ExpenseFormData = z.infer<typeof expenseSchema>;

const CATEGORIES = [
  { value: "food", label: "Food & Drinks" },
  { value: "transport", label: "Transport" },
  { value: "accommodation", label: "Accommodation" },
  { value: "activities", label: "Activities" },
  { value: "shopping", label: "Shopping" },
  { value: "other", label: "Other" },
];

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: {
    description: string;
    amount: number;
    currency: string;
    category: string;
  }) => void;
}

export function AddExpenseModal({ isOpen, onClose, onAdd }: AddExpenseModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ExpenseFormData>({
    resolver: zodResolver(expenseSchema),
    defaultValues: { currency: "USD", category: "food" },
  });

  const onSubmit = (data: ExpenseFormData) => {
    onAdd({
      description: data.description,
      amount: parseFloat(data.amount),
      currency: data.currency,
      category: data.category,
    });
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Expense">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Description"
          placeholder="Dinner at La Casa"
          error={errors.description?.message}
          {...register("description")}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="42.50"
            error={errors.amount?.message}
            {...register("amount")}
          />
          <Select
            label="Currency"
            options={CURRENCIES.map((c) => ({
              value: c.code,
              label: `${c.code} (${c.symbol})`,
            }))}
            error={errors.currency?.message}
            {...register("currency")}
          />
        </div>

        <Select
          label="Category"
          options={CATEGORIES}
          error={errors.category?.message}
          {...register("category")}
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button type="submit">Add Expense</Button>
        </div>
      </form>
    </Modal>
  );
}
