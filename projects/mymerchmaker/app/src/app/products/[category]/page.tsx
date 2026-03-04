import type { Metadata } from "next";
import { CategoryPageClient } from "./CategoryPageClient";
import { PRODUCT_CATEGORIES } from "@/types/product";

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  return {
    title: cat ? `Custom ${cat.name}` : "Products",
    description: cat
      ? `Design and order custom ${cat.name.toLowerCase()} with AI. Upload your images or generate designs from text.`
      : "Browse all custom products.",
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: slug } = await params;
  return <CategoryPageClient slug={slug} />;
}
