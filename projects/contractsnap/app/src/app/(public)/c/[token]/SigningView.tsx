"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, FileText, AlertCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SignatureCanvas from "@/components/contracts/SignatureCanvas";
import { formatDate, formatCurrency } from "@/lib/utils";

function SigningView() {
  const router = useRouter();
  const [agreed, setAgreed] = useState(false);
  const [signatureData, setSignatureData] = useState<string | null>(null);
  const [signing, setSigning] = useState(false);

  // Mock contract data
  const contract = {
    title: "Website Redesign — Service Agreement",
    contractNumber: "CS-001",
    issueDate: "2026-02-15",
    providerName: "Marcus Johnson Plumbing",
    providerEmail: "marcus@example.com",
    clientName: "Sarah Thompson",
    totalAmount: 5000,
    status: "sent" as const,
  };

  const mockSections = [
    {
      heading: "PARTIES",
      paragraphs: [
        'This Freelance Service Agreement is entered into between:',
        `${contract.providerName}, email: ${contract.providerEmail}`,
        `${contract.clientName} ("Client")`,
      ],
    },
    {
      heading: "SCOPE OF WORK",
      paragraphs: [
        "Project: Website Redesign",
        "Complete redesign of the company website including homepage, 5 inner pages, and mobile responsive layout.",
      ],
    },
    {
      heading: "PAYMENT TERMS",
      paragraphs: [
        `Total Project Fee: ${formatCurrency(contract.totalAmount)}`,
        "Payment Schedule: 50% upfront ($2,500) due upon signing, 50% upon completion ($2,500)",
      ],
    },
    {
      heading: "TERMS & CONDITIONS",
      paragraphs: [
        "The Service Provider shall deliver the work as described above within the agreed timeline.",
        "Both parties agree to keep confidential any proprietary information received during the course of this Agreement.",
        "Either party may terminate this Agreement with 14 days written notice.",
      ],
    },
  ];

  const handleSign = async () => {
    if (!agreed || !signatureData) return;
    setSigning(true);
    // Simulate signing delay
    await new Promise((r) => setTimeout(r, 1500));
    router.push(`${window.location.pathname}/signed`);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Contract header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 text-sm text-slate-500 mb-2">
          <FileText className="h-4 w-4" />
          Contract for Review & Signature
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{contract.title}</h1>
        <p className="text-sm text-slate-500 mt-1">
          From {contract.providerName} &middot; {contract.contractNumber} &middot;{" "}
          {formatDate(contract.issueDate)}
        </p>
      </div>

      {/* Contract content */}
      <Card className="mb-8" padding="lg">
        <div className="space-y-6">
          {mockSections.map((section, i) => (
            <div key={i}>
              <h2 className="font-serif text-sm font-semibold text-teal-700 uppercase tracking-wider mb-2">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, j) => (
                <p
                  key={j}
                  className="font-serif text-sm text-slate-700 leading-relaxed mb-2"
                >
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Card>

      {/* Agreement & Signature */}
      <Card padding="lg">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Sign this Contract
        </h2>

        {/* Agreement checkbox */}
        <label className="flex items-start gap-3 mb-6 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
          />
          <span className="text-sm text-slate-600">
            I have read and agree to the terms of this contract. I understand
            that by signing below, this constitutes a legally binding electronic
            signature under the ESIGN Act and UETA.
          </span>
        </label>

        {/* Signature */}
        {agreed ? (
          <div className="mb-6">
            <SignatureCanvas onSave={setSignatureData} />
          </div>
        ) : (
          <div className="mb-6 p-8 border-2 border-dashed border-slate-200 rounded-xl text-center">
            <AlertCircle className="h-6 w-6 text-slate-300 mx-auto mb-2" />
            <p className="text-sm text-slate-400">
              Check the agreement above to enable signing
            </p>
          </div>
        )}

        {/* Sign button */}
        <Button
          size="lg"
          className="w-full"
          onClick={handleSign}
          disabled={!agreed || !signatureData}
          loading={signing}
        >
          <CheckCircle2 className="h-5 w-5" />
          Sign Contract
        </Button>

        <p className="text-xs text-slate-400 text-center mt-3">
          Your IP address and timestamp will be recorded for the audit trail.
        </p>
      </Card>

      {/* Footer */}
      <div className="text-center mt-8">
        <p className="text-xs text-slate-400">
          Powered by{" "}
          <span className="font-semibold">
            Contract<span className="text-teal-600">Snap</span>
          </span>{" "}
          &middot; Secured with encryption
        </p>
      </div>
    </div>
  );
}

export default SigningView;
