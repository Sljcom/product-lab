import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";
import NotFoundIllustration from "@/components/icons/NotFoundIllustration";

function NotFoundPage() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-20 px-4 text-center"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <NotFoundIllustration className="w-64 h-48 mb-6" />
      <h1 className="font-heading text-3xl font-bold text-text-bright">
        Beat not found
      </h1>
      <p className="mt-2 text-text-muted max-w-sm">
        Looks like this beat dropped off the grid. Let&apos;s get you back on track.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Link to="/">
          <Button variant="secondary">
            <ArrowLeft className="size-4" />
            Home
          </Button>
        </Link>
        <Link to="/make">
          <Button>Make a Beat</Button>
        </Link>
      </div>
    </motion.div>
  );
}

export default NotFoundPage;
