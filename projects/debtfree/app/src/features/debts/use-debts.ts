'use client';

import { useState, useEffect, useCallback } from 'react';
import { getDebts } from './debt-actions';
import type { DebtWithPayments } from '@/types/debt';

export function useDebts() {
  const [debts, setDebts] = useState<DebtWithPayments[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getDebts();
      setDebts(data as DebtWithPayments[]);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load debts');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { debts, loading, error, refresh };
}
