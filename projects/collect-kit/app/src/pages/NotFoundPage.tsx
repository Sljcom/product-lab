import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { NotFoundIllustration } from "@/components/illustrations/NotFoundIllustration";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export function NotFoundPage() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[60vh] py-20 px-4 text-center"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <NotFoundIllustration className="w-56 h-56" />
      <h1 className="mt-6 font-heading text-2xl font-bold text-ivory">
        Looks like this fell off the shelf
      </h1>
      <p className="mt-2 text-sm text-ash max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link to="/" className="mt-6">
        <Button variant="secondary">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
      </Link>
    </motion.div>
  );
}
