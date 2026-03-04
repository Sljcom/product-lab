"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { PaymentHistory } from "@/features/debts/payment-history";
import { LogPaymentModal } from "@/features/debts/log-payment-modal";
import { DEBT_TYPE_CONFIG } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { deleteDebt, logPayment } from "@/features/debts/debt-actions";
import { useAppStore } from "@/stores/app-store";
import { useRouter } from "next/navigation";
import type { Debt, Payment } from "@/types/debt";

interface DebtDetailClientProps {
  debt: Debt;
  payments: Payment[];
}

export function DebtDetailClient({ debt, payments }: DebtDetailClientProps) {
  const [showPayment, setShowPayment] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const addToast = useAppStore((s) => s.addToast);
  const router = useRouter();
  const config = DEBT_TYPE_CONFIG[debt.type];
  const progressValue = debt.original_balance > 0
    ? ((debt.original_balance - debt.current_balance) / debt.original_balance) * 100
    : 0;
  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);

  const handleDelete = async () => {
    if (!confirm("Delete this debt and all its payment history? This cannot be undone.")) return;
    setDeleting(true);
    try {
      await deleteDebt(debt.id);
      addToast({ message: "Debt deleted", type: "success" });
      router.push("/dashboard");
    } catch (err) {
      addToast({ message: err instanceof Error ? err.message : "Failed to delete", type: "error" });
      setDeleting(false);
    }
  };

  const handleLogPayment = async (data: { amount: number; date: string; notes?: string }) => {
    await logPayment(debt.id, data);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">
          &larr; Dashboard
        </Link>
      </div>

      <Card padding="lg">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white text-lg font-bold"
              style={{ backgroundColor: config.color }}
            >
              {debt.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">{debt.name}</h1>
              <p className="text-sm text-gray-500">{config.label} &middot; {debt.apr}% APR</p>
            </div>
          </div>
          <Button variant="danger" size="sm" loading={deleting} onClick={handleDelete}>
            Delete
          </Button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-gray-500">Remaining</p>
            <p className="text-lg font-bold text-gray-900">{formatCurrency(debt.current_balance)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Original</p>
            <p className="text-lg font-bold text-gray-500">{formatCurrency(debt.original_balance)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Total Paid</p>
            <p className="text-lg font-bold text-emerald-600">{formatCurrency(totalPaid)}</p>
          </div>
        </div>

        <div className="mt-4">
          <ProgressBar value={progressValue} showLabel />
        </div>

        <div className="mt-4 flex gap-4 text-sm text-gray-500">
          <span>Min payment: {formatCurrency(debt.minimum_payment)}/mo</span>
          <span>Due: {debt.due_date}th of each month</span>
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Payment History</h2>
        <Button size="sm" onClick={() => setShowPayment(true)}>Log Payment</Button>
      </div>

      <Card>
        <PaymentHistory payments={payments} />
      </Card>

      <LogPaymentModal
        open={showPayment}
        onClose={() => setShowPayment(false)}
        onSubmit={handleLogPayment}
        debtName={debt.name}
      />
    </div>
  );
}
