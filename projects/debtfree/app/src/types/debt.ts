export type DebtType =
  | 'credit-card'
  | 'student-loan'
  | 'car-loan'
  | 'medical'
  | 'personal'
  | 'mortgage'
  | 'other';

export interface Debt {
  id: string;
  user_id: string;
  name: string;
  type: DebtType;
  original_balance: number;
  current_balance: number;
  apr: number;
  minimum_payment: number;
  due_date: number;
  created_at: string;
  updated_at: string;
  is_paid_off: boolean;
  priority_order: number | null;
}

export interface Payment {
  id: string;
  debt_id: string;
  user_id: string;
  amount: number;
  date: string;
  notes: string | null;
  created_at: string;
}

export interface DebtWithPayments extends Debt {
  payments: Payment[];
  total_paid: number;
  progress_percentage: number;
}

export const DEBT_TYPE_LABELS: Record<DebtType, string> = {
  'credit-card': 'Credit Card',
  'student-loan': 'Student Loan',
  'car-loan': 'Car Loan',
  medical: 'Medical',
  personal: 'Personal Loan',
  mortgage: 'Mortgage',
  other: 'Other',
};

export const DEBT_TYPE_ICONS: Record<DebtType, string> = {
  'credit-card': 'CreditCard',
  'student-loan': 'GraduationCap',
  'car-loan': 'Car',
  medical: 'Heart',
  personal: 'Banknote',
  mortgage: 'Home',
  other: 'CircleDollarSign',
};

export const DEBT_TYPE_COLORS: Record<DebtType, string> = {
  'credit-card': '#f43f5e',
  'student-loan': '#0ea5e9',
  'car-loan': '#f59e0b',
  medical: '#10b981',
  personal: '#8b5cf6',
  mortgage: '#6366f1',
  other: '#64748b',
};
