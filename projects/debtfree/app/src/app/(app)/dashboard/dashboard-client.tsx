"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { DebtList } from "@/features/debts/debt-list";
import { LogPaymentModal } from "@/features/debts/log-payment-modal";
import { AddDebtForm } from "@/features/debts/add-debt-form";
import { Modal } from "@/components/ui/modal";
import { MountainVisual } from "@/features/progress/mountain-visual";
import { ProgressDashboard } from "@/features/progress/progress-dashboard";
import { DebtFreeCountdown } from "@/features/progress/debt-free-countdown";
import { compareStrategies } from "@/lib/calculations/engine";
import type { DebtWithPayments } from "@/types/debt";
import type { UserProfile } from "@/types/user";
import type { UserBadge } from "@/types/badge";
import { addDebt, deleteDebt, logPayment } from "@/features/debts/debt-actions";

interface DashboardClientProps {
  debts: DebtWithPayments[];
  profile: UserProfile | null;
  earnedBadges: UserBadge[];
}

export function DashboardClient({ debts, profile }: DashboardClientProps) {
  const [showPayment, setShowPayment] = useState(false);
  const [showAddDebt, setShowAddDebt] = useState(false);
  const [editingDebt, setEditingDebt] = useState<DebtWithPayments | null>(null);
  const [paymentDebtId, setPaymentDebtId] = useState<string | null>(null);

  const strategy = profile?.selected_strategy ?? "avalanche";
  const extraPayment = profile?.extra_payment ?? 0;

  const calcDebts = useMemo(
    () =>
      debts
        .filter((d) => d.current_balance > 0)
        .map((d) => ({
          id: d.id,
          name: d.name,
          balance: d.current_balance,
          apr: d.apr,
          minimumPayment: d.minimum_payment,
          priorityOrder: d.priority_order,
        })),
    [debts]
  );

  const comparison = useMemo(
    () => compareStrategies(calcDebts, extraPayment),
    [calcDebts, extraPayment]
  );

  const activeResult = strategy === "snowball" ? comparison.snowball : comparison.avalanche;
  const totalOriginal = debts.reduce((sum, d) => sum + d.original_balance, 0);
  const totalCurrent = debts.reduce((sum, d) => sum + d.current_balance, 0);
  const totalPaid = totalOriginal - totalCurrent;
  const progressPercent = totalOriginal > 0 ? ((totalOriginal - totalCurrent) / totalOriginal) * 100 : 0;

  const paymentDebt = paymentDebtId ? debts.find((d) => d.id === paymentDebtId) : null;

  const handleAddDebt = async (data: {
    name: string;
    type: string;
    current_balance: number;
    original_balance: number;
    apr: number;
    minimum_payment: number;
    due_date: number;
  }) => {
    await addDebt(data);
  };

  const handleLogPayment = async (data: { amount: number; date: string; notes?: string }) => {
    if (!paymentDebtId) return;
    await logPayment(paymentDebtId, data);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">Your debt-free journey</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => setShowAddDebt(true)}>
            Add Debt
          </Button>
          <Button size="sm" onClick={() => setShowPayment(true)} disabled={debts.length === 0}>
            Log Payment
          </Button>
        </div>
      </div>

      {/* Mountain & Countdown */}
      {debts.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <MountainVisual progressPercent={progressPercent} totalPaid={totalPaid} totalRemaining={totalCurrent} />
          <div className="flex flex-col gap-4">
            <DebtFreeCountdown debtFreeDate={activeResult.debtFreeDate} />
            <ProgressDashboard
              debts={debts}
              payoffResult={activeResult}
            />
          </div>
        </div>
      )}

      {/* Debt List */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-gray-900">Your Debts</h2>
        <DebtList
          debts={debts}
          onAddDebt={() => setShowAddDebt(true)}
          onEditDebt={(debt) => { setEditingDebt(debt); setShowAddDebt(true); }}
          onDeleteDebt={async (debtId) => { await deleteDebt(debtId); }}
          onLogPayment={(debtId) => { setPaymentDebtId(debtId); setShowPayment(true); }}
        />
      </div>

      {/* Modals */}
      {showPayment && paymentDebt && (
        <LogPaymentModal
          open={showPayment}
          onClose={() => { setShowPayment(false); setPaymentDebtId(null); }}
          onSubmit={handleLogPayment}
          debtName={paymentDebt.name}
        />
      )}
      <Modal open={showAddDebt} onClose={() => { setShowAddDebt(false); setEditingDebt(null); }} title={editingDebt ? "Edit Debt" : "Add a Debt"}>
        <AddDebtForm
          open={showAddDebt}
          onClose={() => { setShowAddDebt(false); setEditingDebt(null); }}
          onSubmit={handleAddDebt}
          editingDebt={editingDebt}
        />
      </Modal>
    </div>
  );
}
