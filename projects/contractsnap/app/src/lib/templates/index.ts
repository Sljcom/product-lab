import type { TemplateType } from "@/lib/types";
import { ndaTemplate } from "./nda";
import { serviceTemplate } from "./service";
import { sowTemplate } from "./sow";
import { consultingTemplate } from "./consulting";
import { generalTemplate } from "./general";

export interface TemplateSection {
  id: string;
  title: string;
  fields: TemplateFieldDef[];
}

export interface TemplateFieldDef {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "date" | "select" | "currency";
  placeholder?: string;
  required: boolean;
  options?: { label: string; value: string }[];
  hint?: string;
  defaultValue?: string | number;
}

export interface ContractTemplate {
  type: TemplateType;
  name: string;
  description: string;
  icon: string;
  sections: TemplateSection[];
  generateContent: (data: Record<string, unknown>, provider: { name: string; business: string; email: string; address: string }, client: { name: string; email: string; company: string }) => ContractSection[];
}

export interface ContractSection {
  heading: string;
  paragraphs: string[];
}

export const templates: Record<TemplateType, ContractTemplate> = {
  nda: ndaTemplate,
  service: serviceTemplate,
  sow: sowTemplate,
  consulting: consultingTemplate,
  general: generalTemplate,
};

export function getTemplate(type: TemplateType): ContractTemplate {
  return templates[type];
}

export function getAllTemplates(): ContractTemplate[] {
  return Object.values(templates);
}
