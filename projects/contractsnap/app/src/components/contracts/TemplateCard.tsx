import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  ListChecks,
  Briefcase,
  FileSignature,
} from "lucide-react";
import type { TemplateType } from "@/lib/types";

const iconMap = {
  ShieldCheck,
  FileText,
  ListChecks,
  Briefcase,
  FileSignature,
} as const;

const colorMap: Record<TemplateType, string> = {
  nda: "text-violet-600 bg-violet-50 group-hover:bg-violet-100",
  service: "text-teal-600 bg-teal-50 group-hover:bg-teal-100",
  sow: "text-blue-600 bg-blue-50 group-hover:bg-blue-100",
  consulting: "text-amber-600 bg-amber-50 group-hover:bg-amber-100",
  general: "text-emerald-600 bg-emerald-50 group-hover:bg-emerald-100",
};

interface TemplateCardProps {
  type: TemplateType;
  name: string;
  description: string;
  icon: string;
}

function TemplateCard({ type, name, description, icon }: TemplateCardProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] ?? FileText;
  const colors = colorMap[type] ?? "text-slate-600 bg-slate-50";

  return (
    <Link href={`/contracts/new/${type}`}>
      <div className="group bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md hover:border-teal-200 transition-all cursor-pointer h-full">
        <div
          className={`inline-flex items-center justify-center w-12 h-12 rounded-lg transition-colors ${colors} mb-4`}
        >
          <IconComponent className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
          {name}
        </h3>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">
          {description}
        </p>
      </div>
    </Link>
  );
}

export default TemplateCard;
