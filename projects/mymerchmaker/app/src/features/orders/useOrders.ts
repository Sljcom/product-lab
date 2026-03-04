"use client";

import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase/client";
import type { Order } from "@/types/order";

async function getAuthHeaders(): Promise<HeadersInit> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error("Not authenticated");
  return { Authorization: `Bearer ${session.access_token}` };
}

async function fetchOrders(): Promise<Order[]> {
  const headers = await getAuthHeaders();
  const res = await fetch("/api/orders", { headers });
  if (!res.ok) throw new Error("Failed to fetch orders");
  return res.json() as Promise<Order[]>;
}

async function fetchOrder(orderId: string): Promise<Order> {
  const headers = await getAuthHeaders();
  const res = await fetch(`/api/orders/${orderId}`, { headers });
  if (!res.ok) throw new Error("Failed to fetch order");
  return res.json() as Promise<Order>;
}

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders,
  });
}

export function useOrder(orderId: string) {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: () => fetchOrder(orderId),
    enabled: !!orderId,
  });
}
