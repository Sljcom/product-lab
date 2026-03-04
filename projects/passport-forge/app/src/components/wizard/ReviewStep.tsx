"use client";

import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import type { Product, ComplianceDetail } from "@/types/database";
import { validateCompliance } from "@/lib/validation/espr";
import { COUNTRIES } from "@/lib/constants";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import ComplianceComplete from "@/components/illustrations/ComplianceComplete";

interface ReviewStepProps {
  productData: Partial<Product>;
}

function ReviewStep({ productData }: ReviewStepProps) {
  const { status, details } = validateCompliance(productData);

  const compliantFields = details.filter((d) => d.status === "compliant");
  const warningFields = details.filter((d) => d.status === "warning");
  const missingFields = details.filter((d) => d.status === "missing");

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-xl text-ink mb-2">Review & Validate</h2>
      <p className="text-sm text-slate mb-4">
        Review your product details and check compliance status before publishing.
      </p>

      {/* Compliance status card */}
      <Card
        className={
          status === "compliant"
            ? "border-success/30 bg-success-light/30"
            : status === "partial"
              ? "border-warning/30 bg-warning-light/30"
              : status === "non_compliant"
                ? "border-error/30 bg-error-light/30"
                : ""
        }
      >
        <div className="flex items-start gap-4">
          {status === "compliant" ? (
            <ComplianceComplete className="w-20 h-20 shrink-0" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0">
              {status === "non_compliant" ? (
                <XCircle className="h-6 w-6 text-error" />
              ) : (
                <AlertTriangle className="h-6 w-6 text-warning" />
              )}
            </div>
          )}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium text-ink">
                {status === "compliant"
                  ? "All compliance checks passed"
                  : status === "partial"
                    ? "Partially compliant"
                    : "Missing required fields"}
              </h3>
              <Badge
                variant={
                  status === "compliant"
                    ? "compliant"
                    : status === "partial"
                      ? "warning"
                      : "non_compliant"
                }
              >
                {status.replace("_", " ")}
              </Badge>
            </div>
            <p className="text-sm text-slate">
              {compliantFields.length} of {details.length} fields are complete.
              {missingFields.length > 0 &&
                ` ${missingFields.length} required field(s) missing.`}
            </p>
          </div>
        </div>
      </Card>

      {/* Compliance details */}
      <div className="space-y-2">
        {details.map((detail) => (
          <ComplianceItem key={detail.field} detail={detail} />
        ))}
      </div>

      {/* Product summary */}
      <Card>
        <h3 className="font-medium text-ink mb-4">Product Summary</h3>
        <dl className="space-y-3">
          <SummaryRow label="Name" value={productData.name} />
          <SummaryRow label="Category" value={productData.category} />
          <SummaryRow
            label="Materials"
            value={
              productData.materials
                ?.map((m) => `${m.name} (${m.percentage}%)`)
                .join(", ") ?? "None"
            }
          />
          <SummaryRow
            label="Manufacturing country"
            value={
              COUNTRIES.find((c) => c.code === productData.manufacturing_country)?.name ??
              productData.manufacturing_country
            }
          />
          <SummaryRow
            label="Care instructions"
            value={
              productData.care_instructions?.preset.length
                ? `${productData.care_instructions.preset.length} selected`
                : "None"
            }
          />
          <SummaryRow
            label="Certifications"
            value={productData.certifications?.join(", ") || "None"}
          />
        </dl>
      </Card>
    </div>
  );
}

function ComplianceItem({ detail }: { detail: ComplianceDetail }) {
  const icon =
    detail.status === "compliant" ? (
      <CheckCircle2 className="h-4 w-4 text-success" />
    ) : detail.status === "warning" ? (
      <AlertTriangle className="h-4 w-4 text-warning" />
    ) : (
      <XCircle className="h-4 w-4 text-error" />
    );

  return (
    <div className="flex items-center gap-3 py-2 px-3 rounded-button bg-white border border-cloud">
      {icon}
      <span className="text-sm text-charcoal flex-1">{detail.message}</span>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex justify-between">
      <dt className="text-sm text-slate">{label}</dt>
      <dd className="text-sm text-ink font-medium text-right max-w-[60%] truncate">
        {value || "—"}
      </dd>
    </div>
  );
}

export default ReviewStep;
