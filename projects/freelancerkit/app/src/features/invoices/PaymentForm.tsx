import { useState } from "react";
import { format } from "date-fns";
import type { PaymentFormData } from "@/types/invoice";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface PaymentFormProps {
  maxAmount: number;
  onSubmit: (data: PaymentFormData) => void;
  loading?: boolean;
}

function PaymentForm({ maxAmount, onSubmit, loading = false }: PaymentFormProps) {
  const [amount, setAmount] = useState(maxAmount);
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [method, setMethod] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({ amount, date, method: method || undefined, notes: notes || undefined });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Amount"
        type="number"
        min="0.01"
        max={maxAmount}
        step="0.01"
        value={amount}
        onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
      />
      <Input
        label="Date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <Input
        label="Payment Method"
        value={method}
        onChange={(e) => setMethod(e.target.value)}
        placeholder="e.g. Bank Transfer, PayPal, Check"
      />
      <Input
        label="Notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Optional notes"
      />
      <Button type="submit" loading={loading} className="w-full">
        Record Payment
      </Button>
    </form>
  );
}

export default PaymentForm;
