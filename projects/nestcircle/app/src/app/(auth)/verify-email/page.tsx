import Link from "next/link";
import { Mail } from "lucide-react";
import Card from "@/components/ui/Card";

export default function VerifyEmailPage() {
  return (
    <Card className="text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
        <Mail className="h-6 w-6 text-amber-600" />
      </div>
      <h1 className="mb-3 text-2xl font-bold text-stone-900">Check your email</h1>
      <p className="mb-6 text-stone-600">
        We sent you a verification link. Click the link in the email to activate your account.
      </p>
      <Link href="/login" className="text-sm font-medium text-amber-600 hover:text-amber-700">
        Back to login
      </Link>
    </Card>
  );
}
