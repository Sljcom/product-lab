import Logo from "@/components/illustrations/Logo";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-warm-100 px-4 py-12">
      <Link href="/" className="mb-8" aria-label="Go to PetSitter Pro home">
        <Logo size="lg" />
      </Link>
      <div className="w-full max-w-sm">
        {children}
      </div>
    </div>
  );
}
