"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ErrorIllustration } from "@/components/illustrations/ErrorIllustration";

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="text-center"
      >
        <ErrorIllustration className="mx-auto h-40 w-48" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">Something went wrong</h1>
        <p className="mt-2 text-sm text-gray-500">
          An unexpected error occurred. Please try again.
        </p>
        {process.env.NODE_ENV === "development" && error.message && (
          <p className="mt-1 text-xs text-gray-400 font-mono max-w-md mx-auto truncate">
            {error.message}
          </p>
        )}
        <Button className="mt-6" onClick={reset}>
          Try Again
        </Button>
      </motion.div>
    </div>
  );
}
