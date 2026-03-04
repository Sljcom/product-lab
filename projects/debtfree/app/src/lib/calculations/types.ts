export interface DebtInput {
  id: string;
  name: string;
  balance: number;
  apr: number;
  minimumPayment: number;
  priorityOrder: number | null;
}
