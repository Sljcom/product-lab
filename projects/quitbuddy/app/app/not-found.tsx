import Link from 'next/link';
import { NotFoundIllustration } from '@/illustrations/NotFound';
import { Logo } from '@/illustrations/Logo';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] flex flex-col items-center justify-center px-4 text-center">
      <Link href="/" className="mb-10">
        <Logo size="md" />
      </Link>

      <NotFoundIllustration className="w-48 h-40 mb-6" />

      <h1
        className="text-2xl font-light text-[#2D3142] mb-3"
        style={{ fontFamily: 'Fraunces, serif' }}
      >
        The path continues, even in the fog.
      </h1>
      <p className="text-sm text-[#7A7F88] mb-8 max-w-xs">
        This page doesn&apos;t exist — but your journey does. Head back home.
      </p>

      <Link
        href="/"
        className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-[#4A7C59] text-white text-sm font-medium hover:bg-[#5E9970] transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
