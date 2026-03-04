import type { Metadata } from "next";
import Link from "next/link";
import { Download, ArrowRight } from "lucide-react";
import SigningSuccess from "@/components/illustrations/SigningSuccess";

export const metadata: Metadata = {
  title: "Contract Signed",
  description: "Contract has been signed successfully.",
};

export default function SignedConfirmationPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="mb-8">
        <SigningSuccess className="w-48 h-48 mx-auto" />
      </div>

      <h1 className="text-3xl font-bold text-slate-900 mb-3">
        Contract Signed!
      </h1>
      <p className="text-lg text-slate-500 mb-8">
        A copy of the signed contract has been sent to your email.
      </p>

      <div className="flex flex-col items-center gap-4">
        <button className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-colors shadow-sm">
          <Download className="h-5 w-5" />
          Download Signed PDF
        </button>

        <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 mt-8 w-full">
          <p className="text-sm text-slate-600 mb-3">
            Need to send your own contracts?
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors"
          >
            Try ContractSnap Free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="text-xs text-slate-400 mt-2">
            Create professional contracts in 60 seconds. No credit card required.
          </p>
        </div>
      </div>
    </div>
  );
}
