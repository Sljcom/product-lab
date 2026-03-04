import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/core/supabase/client";
import { db } from "@/core/db/dexie";
import { addToSyncQueue } from "@/core/db/sync";
import { useAuth } from "@/core/auth/useAuth";
import type { Expense, CreateExpenseInput, Balance } from "@/types/expense";

export function useExpenses(tripId: string) {
  return useQuery<Expense[]>({
    queryKey: ["expenses", tripId],
    queryFn: async () => {
      if (navigator.onLine) {
        const { data, error } = await supabase
          .from("expenses")
          .select("*, splits:expense_splits(*)")
          .eq("trip_id", tripId)
          .order("created_at", { ascending: false });

        if (!error && data) {
          const expenses = data as Expense[];
          await db.expenses.where("trip_id").equals(tripId).delete();
          await db.expenses.bulkPut(expenses);
          return expenses;
        }
      }
      return db.expenses.where("trip_id").equals(tripId).reverse().sortBy("created_at");
    },
  });
}

export function useCreateExpense() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (input: CreateExpenseInput) => {
      if (!user) throw new Error("Not authenticated");

      const expense: Expense = {
        id: crypto.randomUUID(),
        trip_id: input.trip_id,
        description: input.description,
        amount: input.amount,
        currency: input.currency ?? "USD",
        paid_by: user.id,
        category: input.category,
        created_at: new Date().toISOString(),
      };

      await db.expenses.put(expense);

      if (navigator.onLine) {
        await supabase.from("expenses").insert(expense);

        // Create equal splits
        const splitAmount = input.amount / input.split_between.length;
        const splits = input.split_between.map((userId) => ({
          id: crypto.randomUUID(),
          expense_id: expense.id,
          user_id: userId,
          amount: splitAmount,
        }));
        await supabase.from("expense_splits").insert(splits);
      } else {
        addToSyncQueue({ table: "expenses", operation: "insert", data: expense as unknown as Record<string, unknown> });
      }

      return expense;
    },
    onSuccess: (expense) => {
      void queryClient.invalidateQueries({ queryKey: ["expenses", expense.trip_id] });
    },
  });
}

export function calculateBalances(expenses: Expense[]): Balance[] {
  const netBalances = new Map<string, number>();

  for (const expense of expenses) {
    const splits = expense.splits ?? [];
    for (const split of splits) {
      const key = split.user_id;
      const current = netBalances.get(key) ?? 0;

      if (split.user_id === expense.paid_by) {
        netBalances.set(key, current + (expense.amount - split.amount));
      } else {
        netBalances.set(key, current - split.amount);
      }
    }
  }

  const balances: Balance[] = [];
  const debtors = Array.from(netBalances.entries()).filter(([, v]) => v < 0).sort((a, b) => a[1] - b[1]);
  const creditors = Array.from(netBalances.entries()).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);

  let di = 0;
  let ci = 0;

  while (di < debtors.length && ci < creditors.length) {
    const debtor = debtors[di];
    const creditor = creditors[ci];
    if (!debtor || !creditor) break;

    const amount = Math.min(-debtor[1], creditor[1]);
    if (amount > 0.01) {
      balances.push({
        from_user_id: debtor[0],
        to_user_id: creditor[0],
        amount: Math.round(amount * 100) / 100,
        currency: expenses[0]?.currency ?? "USD",
      });
    }

    debtor[1] += amount;
    creditor[1] -= amount;

    if (Math.abs(debtor[1]) < 0.01) di++;
    if (Math.abs(creditor[1]) < 0.01) ci++;
  }

  return balances;
}
