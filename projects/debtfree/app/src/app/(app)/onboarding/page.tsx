"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AddDebtForm } from "@/features/debts/add-debt-form";
import { Card } from "@/components/ui/card";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [debtsAdded, setDebtsAdded] = useState(0);
  const router = useRouter();

  return (
    <div className="mx-auto max-w-md py-10">
      {/* Progress */}
      <div className="mb-8 flex items-center justify-center gap-2">
        {[1, 2].map((s) => (
          <div
            key={s}
            className={`h-2 w-16 rounded-full ${
              s <= step ? "bg-emerald-500" : "bg-gray-200"
            }`}
          />
        ))}
      </div>

      {step === 1 && (
        <Card padding="lg">
          <h1 className="mb-2 text-xl font-bold text-gray-900">
            {debtsAdded === 0
              ? "Add your first debt"
              : `${debtsAdded} debt${debtsAdded > 1 ? "s" : ""} added!`}
          </h1>
          <p className="mb-4 text-sm text-gray-500">
            Enter your debts one at a time. You can always add more later.
          </p>
          <AddDebtForm
            open={step === 1}
            onClose={() => {}}
            onSubmit={async () => { setDebtsAdded((c) => c + 1); }}
          />
          {debtsAdded > 0 && (
            <div className="mt-4 flex gap-2">
              <Button variant="secondary" className="flex-1" onClick={() => setDebtsAdded((c) => c)}>
                Add Another
              </Button>
              <Button className="flex-1" onClick={() => setStep(2)}>
                That&apos;s All
              </Button>
            </div>
          )}
        </Card>
      )}

      {step === 2 && (
        <Card padding="lg" className="text-center">
          <h1 className="mb-2 text-xl font-bold text-gray-900">
            You&apos;re all set!
          </h1>
          <p className="mb-6 text-sm text-gray-500">
            Head to your dashboard to see your strategy comparison and start your debt-free journey.
          </p>
          <Button size="lg" onClick={() => router.push("/dashboard")}>
            Go to Dashboard
          </Button>
        </Card>
      )}
    </div>
  );
}
