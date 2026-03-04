import SuccessPayment from "@/components/illustrations/SuccessPayment";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Payment Received" };

export default function InvoicePaidPage() {
  return (
    <div className="min-h-screen bg-warm-100 flex items-center justify-center px-4">
      <div className="max-w-sm w-full text-center">
        <div className="flex justify-center mb-6">
          <SuccessPayment />
        </div>
        <h1 className="text-2xl font-bold text-warm-900 mb-2">Payment received!</h1>
        <p className="text-warm-600 mb-6">Thank you for your payment. Your pet sitter has been notified.</p>
      </div>
    </div>
  );
}
