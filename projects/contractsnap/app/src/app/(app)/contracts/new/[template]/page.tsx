import type { Metadata } from "next";
import { TEMPLATE_CONFIG } from "@/lib/constants";
import type { TemplateType } from "@/lib/types";
import ContractBuilder from "./ContractBuilder";

interface PageProps {
  params: Promise<{ template: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { template } = await params;
  const config = TEMPLATE_CONFIG[template as TemplateType];
  return {
    title: config ? `New ${config.name}` : "New Contract",
  };
}

export default async function ContractBuilderPage({ params }: PageProps) {
  const { template } = await params;
  const templateType = template as TemplateType;
  const config = TEMPLATE_CONFIG[templateType];

  if (!config) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-slate-900">Template not found</h1>
        <p className="mt-2 text-slate-500">The template &quot;{template}&quot; does not exist.</p>
      </div>
    );
  }

  return <ContractBuilder templateType={templateType} />;
}
