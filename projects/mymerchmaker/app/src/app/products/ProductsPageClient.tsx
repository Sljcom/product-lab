"use client";

import { motion } from "framer-motion";
import { Sparkles, Palette, Package } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/types/product";
import { CategoryCard } from "@/features/products/CategoryCard";
import { ProductGrid } from "@/features/products/ProductGrid";
import { RecentlyViewed } from "@/features/products/RecentlyViewed";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

export function ProductsPageClient() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-gray-100 bg-gradient-to-b from-brand-50/60 to-white dark:border-gray-800 dark:from-brand-950/40 dark:to-gray-950">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <motion.div
            className="text-center"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl"
            >
              What will you create?
            </motion.h1>
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="mx-auto mt-3 max-w-lg text-gray-500 dark:text-gray-400"
            >
              Pick a product, upload a photo or describe a design, and our AI will bring it to life.
            </motion.p>

            {/* Value props */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-brand-500" />
                AI-powered designs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Palette className="h-4 w-4 text-accent-500" />
                6 style transfers
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Package className="h-4 w-4 text-green-500" />
                No minimum order
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Category Grid */}
        <motion.div
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          {PRODUCT_CATEGORIES.map((cat) => (
            <motion.div key={cat.id} variants={fadeUp} transition={{ duration: 0.3 }}>
              <CategoryCard category={cat} />
            </motion.div>
          ))}
        </motion.div>

        {/* Recently Viewed */}
        <RecentlyViewed />

        {/* All Products */}
        <motion.div
          className="mt-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">All Products</h2>
          </div>
          <ProductGrid showSearch />
        </motion.div>
      </div>
    </div>
  );
}
