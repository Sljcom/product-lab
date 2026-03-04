import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  ListChecks,
  Briefcase,
  FileSignature,
  ArrowLeft,
} from "lucide-react";
import Card from "@/components/ui/Card";
import { TEMPLATE_CONFIG } from "@/lib/constants";
import type { TemplateType } from "@/lib/types";

// --- Icon mapping ---

const iconMap: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="h-7 w-7 text-teal-600" />,
  FileText: <FileText className="h-7 w-7 text-teal-600" />,
  ListChecks: <ListChecks className="h-7 w-7 text-teal-600" />,
  Briefcase: <Briefcase className="h-7 w-7 text-teal-600" />,
  FileSignature: <FileSignature className="h-7 w-7 text-teal-600" />,
};

// --- Page ---

export default function NewContractPage() {
  const templateKeys = Object.keys(TEMPLATE_CONFIG) as TemplateType[];

  return (
    <div className="space-y-8">
      {/* Back link */}
      <Link
        href="/contracts"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-teal-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to contracts
      </Link>

      {/* Header */}
      <div className="text-center max-w-xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900">
          Choose a Template
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Select the type of contract you need
        </p>
      </div>

      {/* Template grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {templateKeys.map((key) => {
          const template = TEMPLATE_CONFIG[key];
          return (
            <Link key={key} href={`/contracts/new/${key}`}>
              <Card
                hover
                padding="lg"
                className="flex flex-col items-center text-center h-full"
              >
                <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-teal-50 mb-4">
                  {iconMap[template.icon] ?? (
                    <FileText className="h-7 w-7 text-teal-600" />
                  )}
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {template.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                  {template.description}
                </p>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
