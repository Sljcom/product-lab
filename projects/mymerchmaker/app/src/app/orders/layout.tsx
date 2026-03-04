import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Orders",
  description: "Track your orders and view your purchase history.",
};

export default function OrdersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
