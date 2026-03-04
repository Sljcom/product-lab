import { Mail } from "lucide-react";
import Card from "@/components/ui/Card";
import Link from "next/link";

export default function VerifyPage() {
  return (
    <Card padding="lg" className="text-center">
      <div className="mx-auto w-16 h-16 rounded-full bg-forge-teal-light flex items-center justify-center mb-4">
        <Mail className="h-8 w-8 text-forge-teal" />
      </div>
      <h1 className="font-serif text-2xl text-ink mb-2">Check your email</h1>
      <p className="text-sm text-slate mb-6">
        We&apos;ve sent a verification link to your email address. Click the link to
        activate your account and start creating product passports.
      </p>
      <p className="text-xs text-slate">
        Didn&apos;t receive the email? Check your spam folder, or{" "}
        <Link href="/signup" className="text-forge-blue hover:underline">
          try again
        </Link>
        .
      </p>
    </Card>
  );
}
