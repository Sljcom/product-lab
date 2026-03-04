import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BrokenLink } from "@/components/illustrations/BrokenLink";
import { Button } from "@/components/Button";

export function NotFoundPage() {
  return (
    <motion.div
      className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <BrokenLink className="mb-6 w-48" />
      <h1 className="font-heading text-2xl font-bold text-text-primary">
        Link not found
      </h1>
      <p className="mt-2 max-w-sm text-text-secondary">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="mt-6">
        <Button variant="secondary">Back to Home</Button>
      </Link>
    </motion.div>
  );
}
