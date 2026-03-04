import Link from "next/link";
import NotFoundIllustration from "@/components/illustrations/NotFound";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="text-center">
        <NotFoundIllustration className="w-48 h-48 mx-auto mb-8" />
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Page not found
        </h1>
        <p className="text-slate-500 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-medium text-white hover:bg-teal-700 transition-colors shadow-sm"
        >
          Go to Homepage
        </Link>
      </div>
    </div>
  );
}
