import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your order for custom merchandise.",
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
