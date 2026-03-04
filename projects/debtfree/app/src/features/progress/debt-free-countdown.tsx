'use client';

import { Calendar } from 'lucide-react';
import { differenceInDays, differenceInMonths, format } from 'date-fns';

interface DebtFreeCountdownProps {
  debtFreeDate: string;
}

export function DebtFreeCountdown({ debtFreeDate }: DebtFreeCountdownProps) {
  const target = new Date(debtFreeDate);
  const now = new Date();
  const days = differenceInDays(target, now);
  const months = differenceInMonths(target, now);

  if (days <= 0) {
    return (
      <div className="rounded-xl bg-emerald-50 p-6 text-center">
        <div className="text-4xl mb-2">🎉</div>
        <p className="text-xl font-bold text-emerald-700">You&apos;re Debt-Free!</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 p-6 text-white">
      <div className="flex items-center gap-2 mb-3">
        <Calendar className="h-5 w-5" />
        <h3 className="font-semibold">Debt-Free Countdown</h3>
      </div>
      <p className="text-3xl font-bold">{days} days</p>
      <p className="text-sm opacity-80">
        {months} months until {format(target, 'MMMM yyyy')}
      </p>
    </div>
  );
}
