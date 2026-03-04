import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import NotFoundIllustration from "@/components/illustrations/NotFoundIllustration";
import { Zap } from "lucide-react";

function NotFoundPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center"
    >
      <NotFoundIllustration className="mb-6 h-44" />
      <h1 className="font-heading text-4xl font-bold text-brand-text">404</h1>
      <p className="mt-2 text-lg text-brand-text-secondary">
        You're in the wrong room.
      </p>
      <Link to="/" className="mt-6">
        <Button>
          <Zap className="size-4" />
          Back to TypeTown
        </Button>
      </Link>
    </motion.div>
  );
}

export default NotFoundPage;
