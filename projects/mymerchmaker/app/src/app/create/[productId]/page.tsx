import type { Metadata } from "next";
import Link from "next/link";
import { DesignStudio } from "@/features/design/DesignStudio";
import { RecentlyViewed } from "@/features/products/RecentlyViewed";
import { ROUTES } from "@/lib/constants";

interface PageProps {
  params: Promise<{ productId: string }>;
}

export const metadata: Metadata = {
  title: "Design Studio",
  description: "Create your custom design with AI tools, photo upload, and text editor.",
};

export default async function CreatePage({ params }: PageProps) {
  const { productId } = await params;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8 lg:pb-8">
      <nav className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        <Link href={ROUTES.products} className="hover:text-gray-700 dark:hover:text-gray-200">
          Products
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-gray-100">Design Studio</span>
      </nav>

      <DesignStudio productId={productId} />

      <div className="mt-12 border-t border-gray-100 pt-2 dark:border-gray-800">
        <RecentlyViewed excludeProductId={productId} maxItems={6} />
      </div>
    </div>
  );
}
