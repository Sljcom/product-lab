'use client';

import { useState, useMemo } from 'react';
import { useDebts } from '@/features/debts/use-debts';
import { useAuth } from '@/features/auth/use-auth';
import { ProgressDashboard } from '@/features/progress/progress-dashboard';
import { MountainVisual } from '@/features/progress/mountain-visual';
import { DebtFreeCountdown } from '@/features/progress/debt-free-countdown';
import { StatsSummary } from '@/features/progress/stats-summary';
import { DebtList } from '@/features/debts/debt-list';
import { AddDebtForm } from '@/features/debts/add-debt-form';
import { LogPaymentModal } from '@/features/debts/log-payment-modal';
import { addDebt, updateDebt, deleteDebt, logPayment } from '@/features/debts/debt-actions';
import { toast } from '@/components/ui/toast';
import { compareStrategies } from '@/lib/calculations';
import { useAppStore } from '@/stores/app-store';
import type { DebtWithPayments } from '@/types/debt';

export default function DashboardPage() {
  const { debts, loading, refresh } = useDebts();
  useAuth();
  const extraPayment = useAppStore((s) => s.extraPayment);

  const [showAddDebt, setShowAddDebt] = useState(false);
  const [editingDebt, setEditingDebt] = useState<DebtWithPayments | null>(null);
  const [paymentDebtId, setPaymentDebtId] = useState<string | null>(null);

  const totalOriginal = debts.reduce((sum, d) => sum + d.original_balance, 0);
  const totalRemaining = debts.reduce((sum, d) => sum + d.current_balance, 0);
  const progressPercent = totalOriginal > 0 ? ((totalOriginal - totalRemaining) / totalOriginal) * 100 : 0;

  const comparison = useMemo(() => {
    if (debts.length === 0) return null;
    return compareStrategies(debts, extraPayment);
  }, [debts, extraPayment]);

  const currentResult = comparison?.avalanche ?? null;
  const paymentDebt = debts.find((d) => d.id === paymentDebtId);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {debts.length > 0 && (
        <>
          <MountainVisual
            progressPercent={progressPercent}
            totalPaid={totalOriginal - totalRemaining}
            totalRemaining={totalRemaining}
          />
          <ProgressDashboard debts={debts} payoffResult={currentResult} />
          {currentResult && currentResult.totalMonths > 0 && (
            <DebtFreeCountdown debtFreeDate={currentResult.debtFreeDate} />
          )}
          <StatsSummary
            totalOriginal={totalOriginal}
            totalRemaining={totalRemaining}
            totalInterestSaved={currentResult?.interestSaved ?? 0}
          />
        </>
      )}

      <DebtList
        debts={debts}
        onAddDebt={() => setShowAddDebt(true)}
        onEditDebt={(debt) => { setEditingDebt(debt); setShowAddDebt(true); }}
        onDeleteDebt={async (id) => {
          try {
            await deleteDebt(id);
            toast('success', 'Debt deleted');
            refresh();
          } catch { toast('error', 'Failed to delete debt'); }
        }}
        onLogPayment={(id) => setPaymentDebtId(id)}
      />

      <AddDebtForm
        open={showAddDebt}
        onClose={() => { setShowAddDebt(false); setEditingDebt(null); }}
        editingDebt={editingDebt}
        onSubmit={async (data) => {
          if (editingDebt) {
            await updateDebt(editingDebt.id, data);
            toast('success', 'Debt updated');
          } else {
            await addDebt(data);
            toast('success', 'Debt added!');
          }
          refresh();
        }}
      />

      {paymentDebt && (
        <LogPaymentModal
          open={!!paymentDebtId}
          onClose={() => setPaymentDebtId(null)}
          debtName={paymentDebt.name}
          onSubmit={async (data) => {
            await logPayment(paymentDebt.id, data);
            toast('success', 'Payment logged!');
            refresh();
          }}
        />
      )}
    </div>
  );
}
