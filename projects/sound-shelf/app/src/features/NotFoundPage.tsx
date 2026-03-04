import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import NotFound from "@/components/illustrations/NotFound";

function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 — SoundShelf</title>
      </Helmet>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center"
      >
        <NotFound className="w-48 h-48 mb-8" />
        <h1 className="font-display text-4xl font-bold text-white mb-2">
          404 — Silence Found
        </h1>
        <p className="text-slate-400 max-w-md mb-8">
          This page doesn&apos;t exist, but your perfect mix is just one click away.
        </p>
        <Link
          to="/mixer"
          className="rounded-xl bg-amber-500 px-8 py-3 text-base font-semibold text-slate-950 hover:bg-amber-400 transition-colors"
        >
          Back to mixer
        </Link>
      </motion.div>
    </>
  );
}

export default NotFoundPage;
