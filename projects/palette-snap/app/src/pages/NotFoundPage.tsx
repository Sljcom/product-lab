import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { NotFound } from "@/components/illustrations/NotFound";

export function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page not found — PaletteSnap</title>
      </Helmet>

      <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 text-center">
        <NotFound className="w-64 h-48 mb-6" />
        <h1 className="font-serif text-3xl text-obsidian mb-3">Page not found</h1>
        <p className="text-ash max-w-xs mb-8">
          This page doesn't exist, but your brand kit is just a photo upload away.
        </p>
        <Link
          to="/"
          className="rounded-xl bg-plum-800 px-6 py-3 text-sm font-medium text-white hover:bg-plum-700 transition-colors"
        >
          Back to PaletteSnap
        </Link>
      </div>
    </>
  );
}
