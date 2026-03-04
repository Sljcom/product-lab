'use client';

import { useState, useEffect, useCallback } from 'react';
import type { AddressSuggestion } from '@/types/app';

export function useAddressAutocomplete() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSuggestions = useCallback(async (q: string) => {
    if (!q.trim() || q.length < 3) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    try {
      const { geocodeAddress } = await import('@/lib/geocoding');
      const results = await geocodeAddress(q);
      setSuggestions(results);
    } catch {
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchSuggestions(query);
    }, 250);
    return () => clearTimeout(timer);
  }, [query, fetchSuggestions]);

  return { query, setQuery, suggestions, loading, clearSuggestions: () => setSuggestions([]) };
}
