import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved products. Tap the heart on any product to add it here.",
};

export default function WishlistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
