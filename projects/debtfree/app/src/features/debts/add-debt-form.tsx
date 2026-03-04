'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Modal } from '@/components/ui/modal';
import type { DebtWithPayments, DebtType } from '@/types/debt';
import { DEBT_TYPE_CONFIG } from '@/lib/constants';

const DEBT_TYPE_OPTIONS = (Object.entries(DEBT_TYPE_CONFIG) as [DebtType, { label: string }][]).map(
  ([value, { label }]) => ({ value, label })
);

interface AddDebtFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    type: string;
    current_balance: number;
    original_balance: number;
    apr: number;
    minimum_payment: number;
    due_date: number;
  }) => Promise<void>;
  editingDebt?: DebtWithPayments | null;
}

export function AddDebtForm({ open, onClose, onSubmit, editingDebt }: AddDebtFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState(editingDebt?.name ?? '');
  const [type, setType] = useState<string>(editingDebt?.type ?? 'credit-card');
  const [currentBalance, setCurrentBalance] = useState(editingDebt?.current_balance?.toString() ?? '');
  const [originalBalance, setOriginalBalance] = useState(editingDebt?.original_balance?.toString() ?? '');
  const [apr, setApr] = useState(editingDebt?.apr?.toString() ?? '');
  const [minimumPayment, setMinimumPayment] = useState(editingDebt?.minimum_payment?.toString() ?? '');
  const [dueDate, setDueDate] = useState(editingDebt?.due_date?.toString() ?? '15');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const currentBal = parseFloat(currentBalance);
      const originalBal = parseFloat(originalBalance || currentBalance);

      await onSubmit({
        name: name.trim(),
        type,
        current_balance: currentBal,
        original_balance: originalBal,
        apr: parseFloat(apr),
        minimum_payment: parseFloat(minimumPayment),
        due_date: parseInt(dueDate, 10),
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save debt');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={editingDebt ? 'Edit Debt' : 'Add New Debt'} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Debt Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Chase Visa" required />
        <Select label="Type" value={type} onChange={(e) => setType(e.target.value)} options={DEBT_TYPE_OPTIONS} />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Current Balance ($)" type="number" step="0.01" min="0" value={currentBalance} onChange={(e) => setCurrentBalance(e.target.value)} placeholder="5000" required />
          <Input label="Original Balance ($)" type="number" step="0.01" min="0" value={originalBalance} onChange={(e) => setOriginalBalance(e.target.value)} placeholder="8000" hint="For progress tracking" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="APR (%)" type="number" step="0.01" min="0" max="100" value={apr} onChange={(e) => setApr(e.target.value)} placeholder="19.99" required />
          <Input label="Min. Payment ($)" type="number" step="0.01" min="0" value={minimumPayment} onChange={(e) => setMinimumPayment(e.target.value)} placeholder="150" required />
        </div>
        <Input label="Due Date (Day of Month)" type="number" min="1" max="31" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
          <Button type="submit" loading={loading} className="flex-1">
            {editingDebt ? 'Save Changes' : 'Add Debt'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
