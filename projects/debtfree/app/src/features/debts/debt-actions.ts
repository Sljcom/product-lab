'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { debtSchema, paymentSchema } from '@/lib/validations';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function validateUuid(id: string): void {
  if (!UUID_REGEX.test(id)) throw new Error('Invalid ID');
}

export async function getDebts() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('debts')
    .select('*, payments(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return (data ?? []).map((debt) => ({
    ...debt,
    payments: debt.payments ?? [],
    total_paid: (debt.payments ?? []).reduce((sum: number, p: { amount: number }) => sum + p.amount, 0),
    progress_percentage: debt.original_balance > 0
      ? Math.min(100, ((debt.original_balance - debt.current_balance) / debt.original_balance) * 100)
      : 0,
  }));
}

export async function addDebt(formData: {
  name: string;
  type: string;
  current_balance: number;
  original_balance: number;
  apr: number;
  minimum_payment: number;
  due_date: number;
}) {
  const parsed = debtSchema.safeParse(formData);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? 'Invalid input');
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { error } = await supabase.from('debts').insert({
    user_id: user.id,
    name: parsed.data.name,
    type: parsed.data.type,
    current_balance: parsed.data.current_balance,
    original_balance: parsed.data.original_balance,
    apr: parsed.data.apr,
    minimum_payment: parsed.data.minimum_payment,
    due_date: parsed.data.due_date,
    is_paid_off: false,
  });

  if (error) throw error;
  revalidatePath('/dashboard');
  revalidatePath('/strategies');
}

export async function updateDebt(debtId: string, formData: {
  name: string;
  type: string;
  current_balance: number;
  original_balance: number;
  apr: number;
  minimum_payment: number;
  due_date: number;
}) {
  validateUuid(debtId);
  const parsed = debtSchema.safeParse(formData);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? 'Invalid input');
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { error } = await supabase
    .from('debts')
    .update({
      name: parsed.data.name,
      type: parsed.data.type,
      current_balance: parsed.data.current_balance,
      original_balance: parsed.data.original_balance,
      apr: parsed.data.apr,
      minimum_payment: parsed.data.minimum_payment,
      due_date: parsed.data.due_date,
    })
    .eq('id', debtId)
    .eq('user_id', user.id);

  if (error) throw error;
  revalidatePath('/dashboard');
  revalidatePath('/strategies');
}

export async function deleteDebt(debtId: string) {
  validateUuid(debtId);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { error } = await supabase
    .from('debts')
    .delete()
    .eq('id', debtId)
    .eq('user_id', user.id);

  if (error) throw error;
  revalidatePath('/dashboard');
  revalidatePath('/strategies');
}

export async function logPayment(debtId: string, formData: {
  amount: number;
  date: string;
  notes?: string;
}) {
  validateUuid(debtId);
  const parsed = paymentSchema.safeParse(formData);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? 'Invalid input');
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  // Insert payment
  const { error: paymentError } = await supabase.from('payments').insert({
    debt_id: debtId,
    user_id: user.id,
    amount: parsed.data.amount,
    date: parsed.data.date,
    notes: parsed.data.notes ?? null,
  });
  if (paymentError) throw paymentError;

  // Update debt balance
  const { data: debt } = await supabase
    .from('debts')
    .select('current_balance')
    .eq('id', debtId)
    .eq('user_id', user.id)
    .single();

  if (debt) {
    const newBalance = Math.max(0, debt.current_balance - formData.amount);
    await supabase
      .from('debts')
      .update({
        current_balance: newBalance,
        is_paid_off: newBalance === 0,
      })
      .eq('id', debtId)
      .eq('user_id', user.id);
  }

  revalidatePath('/dashboard');
  revalidatePath('/strategies');
}
