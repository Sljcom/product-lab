import { z } from 'zod';

export const debtSchema = z.object({
  name: z.string().min(1, { error: 'Name is required' }).max(100, { error: 'Name must be 100 characters or less' }),
  type: z.enum(['credit-card', 'student-loan', 'car-loan', 'medical', 'personal', 'mortgage', 'other']),
  current_balance: z.number().min(0.01, { error: 'Balance must be greater than $0' }).max(10_000_000, { error: 'Balance too large' }),
  original_balance: z.number().min(0.01, { error: 'Original balance must be greater than $0' }).max(10_000_000, { error: 'Balance too large' }),
  apr: z.number().min(0, { error: 'APR cannot be negative' }).max(100, { error: 'APR cannot exceed 100%' }),
  minimum_payment: z.number().min(0, { error: 'Minimum payment cannot be negative' }).max(1_000_000, { error: 'Payment too large' }),
  due_date: z.number().int().min(1, { error: 'Day must be 1-31' }).max(31, { error: 'Day must be 1-31' }),
});

export const paymentSchema = z.object({
  amount: z.number().min(0.01, { error: 'Amount must be greater than $0' }).max(10_000_000, { error: 'Amount too large' }),
  date: z.string().min(1, { error: 'Date is required' }),
  notes: z.string().max(500, { error: 'Notes must be 500 characters or less' }).optional(),
});

export const profileSchema = z.object({
  display_name: z.string().max(50, { error: 'Name must be 50 characters or less' }).optional(),
  avatar_id: z.number().int().min(0).max(11),
});

export type DebtFormData = z.infer<typeof debtSchema>;
export type PaymentFormData = z.infer<typeof paymentSchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;
