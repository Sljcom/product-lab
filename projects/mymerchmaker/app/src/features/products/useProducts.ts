"use client";

import { useQuery } from "@tanstack/react-query";
import type { PrintifyProduct } from "@/types/product";

async function fetchProducts(category?: string): Promise<PrintifyProduct[]> {
  const url = category ? `/api/products?category=${category}` : "/api/products";
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json() as Promise<PrintifyProduct[]>;
}

async function fetchProduct(productId: string): Promise<PrintifyProduct> {
  const res = await fetch(`/api/products/${productId}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json() as Promise<PrintifyProduct>;
}

export function useProducts(category?: string) {
  return useQuery({
    queryKey: ["products", category],
    queryFn: () => fetchProducts(category),
  });
}

export function useProduct(productId: string) {
  return useQuery({
    queryKey: ["product", productId],
    queryFn: () => fetchProduct(productId),
    enabled: !!productId,
  });
}
