"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { NotFoundIllustration } from "@/components/illustrations/NotFoundIllustration";
import { ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="text-center"
      >
        <NotFoundIllustration className="mx-auto h-40 w-48" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">Page Not Found</h1>
        <p className="mt-2 text-gray-500">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href={ROUTES.home}>
          <Button className="mt-6">Go Home</Button>
        </Link>
      </motion.div>
    </div>
  );
}
