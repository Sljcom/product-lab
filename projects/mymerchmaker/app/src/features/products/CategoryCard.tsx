import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { CategoryIcon } from "@/components/CategoryIcon";
import type { ProductCategory } from "@/types/product";

interface CategoryCardProps {
  category: ProductCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={ROUTES.category(category.slug)}
      className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:shadow-gray-900/30"
    >
      <CategoryIcon icon={category.icon} className="h-8 w-8 text-brand-500" />
      <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{category.name}</span>
      <span className="text-xs text-gray-500 dark:text-gray-400">{category.description}</span>
    </Link>
  );
}
