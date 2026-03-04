import type { Metadata } from "next";
import { ProductsPageClient } from "./ProductsPageClient";

export const metadata: Metadata = {
  title: "Browse Products",
  description: "Choose from mugs, t-shirts, hoodies, phone cases, tote bags, stickers, and more to customize with your designs.",
};

export default function ProductsPage() {
  return <ProductsPageClient />;
}
