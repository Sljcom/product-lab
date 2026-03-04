import Link from "next/link";
import Logo from "@/components/illustrations/Logo";
import NotFound from "@/components/illustrations/NotFound";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 text-center">
      <Logo size={32} className="mb-10" />
      <NotFound className="w-48 h-40 mx-auto mb-8" />
      <h1 className="font-display text-3xl font-bold text-slate-900 mb-2">Page not found</h1>
      <p className="text-slate-500 mb-8 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist, or the creator hasn&apos;t set up their page yet.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
      >
        Go home
      </Link>
    </div>
  );
}
